import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, X, Send, Terminal } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { easeOutExpo } from "@/lib/motion";
import { showErrorAlert, showSuccessAlert } from "@/lib/alerts";

type Message = {
  id: string;
  type: "bot" | "user";
  text: string;
};

const FloatingChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "msg-init", type: "bot", text: "Hello! Welcome to PREPX INFOTECH. Which software or hiring need can we assist with?" }
  ]);

  const [step, setStep] = useState<number>(0);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [leadData, setLeadData] = useState({
    interest: "",
    description: "",
    email: ""
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const resetChat = () => {
    setMessages([{ id: "msg-init", type: "bot", text: "Hello! Welcome to PREPX INFOTECH. Which software or hiring need can we assist with?" }]);
    setStep(0);
    setLeadData({ interest: "", description: "", email: "" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const addBotMessage = (text: string, delay = 280) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: `msg-${Date.now()}-${Math.random()}`, type: "bot", text }]);
      setIsTyping(false);
    }, delay);
  };

  const handleOptionSelect = (option: string) => {
    setMessages((prev) => [...prev, { id: `msg-${Date.now()}-${Math.random()}`, type: "user", text: option }]);
    setLeadData((prev) => ({ ...prev, interest: option }));
    setStep(1);
    addBotMessage(`Noted. Please share brief details regarding "${option}".`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    setMessages((prev) => [...prev, { id: `msg-${Date.now()}-${Math.random()}`, type: "user", text: userText }]);
    setInputValue("");

    if (step === 1) {
      setLeadData((prev) => ({ ...prev, description: userText }));
      setStep(2);
      addBotMessage("Thank you. Please provide your work email so our team can respond.");
    } else if (step === 2) {
      setLeadData((prev) => ({ ...prev, email: userText }));
      setStep(3);
      setIsTyping(true);

      try {
        if (db) {
          await addDoc(collection(db, "contact_inquiries"), {
            interest: leadData.interest,
            description: leadData.description,
            email: userText,
            timestamp: new Date().toISOString(),
            source: "Inquiry Desk"
          });
        }
        setIsTyping(false);
        addBotMessage("Thank you. Your enquiry has been recorded and our engineering desk will reply within one business day.", 200);
        void showSuccessAlert(
          "Inquiry Submitted!",
          "We received your request via our Inquiry Desk and will follow up within one business day."
        );
      } catch (err) {
        console.error("Firebase sync error:", err);
        setIsTyping(false);
        void showErrorAlert(
          "Submission Error",
          "Could not save your request right now. Please email hello@prepxinfotech.com directly."
        );
      }
    }
  };

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-4 right-4 z-30">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="h-10 px-4 rounded-md btn-primary-light flex items-center gap-2 text-xs font-semibold whitespace-nowrap"
            aria-label="Open Business Inquiry Desk"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Inquiry Desk</span>
          </button>
        </div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: easeOutExpo }}
            className="fixed bottom-5 right-5 z-40 w-[340px] sm:w-[380px] h-[500px] max-h-[82vh] bg-[#101116] rounded-xl shadow-soft-xl border border-white/[0.12] flex flex-col overflow-hidden"
          >
            <div className="bg-[#1B1D24] border-b border-white/[0.08] text-[#F2F2F2] px-4 py-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-md bg-[#08090D] border border-white/[0.12] flex items-center justify-center text-[#A78BFA]">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[#F2F2F2] font-semibold font-display text-sm leading-tight">PREPX Inquiry Desk</h3>
                  <p className="text-[#9296A3] text-[11px] leading-tight">Responds within one business day</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-[#9296A3] hover:text-[#F2F2F2] transition-colors p-1.5 rounded-md hover:bg-white/[0.06]"
                aria-label="Close inquiry panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-[#08090D] space-y-3">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[84%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.type === "user"
                        ? "bg-[#F2F2F2] text-[#08090D] font-medium"
                        : "bg-[#111318] border border-white/[0.08] text-[#C7CAD3]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-[#111318] border border-white/[0.08] rounded-lg px-3.5 py-2.5 text-xs text-[#9296A3] font-mono">
                    Writing...
                  </div>
                </div>
              )}

              {step === 3 && !isTyping && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={resetChat}
                    className="btn-secondary-dark text-xs font-semibold px-4 py-2 rounded-md"
                  >
                    Start New Inquiry
                  </button>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {step === 0 && !isTyping && (
              <div className="p-3.5 bg-[#111318] border-t border-white/[0.08] shrink-0 flex flex-wrap gap-1.5 w-full">
                {["Custom Software", "Mobile App", "ERP / HRMS", "School / Hospital", "Hire Developers"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleOptionSelect(opt)}
                    className="text-xs font-medium text-[#C7CAD3] bg-[#1B1D24] border border-white/[0.08] hover:border-[#A78BFA]/60 hover:text-[#F2F2F2] px-3 py-1.5 rounded-md transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {step > 0 && step < 3 && (
              <div className="p-3 bg-[#111318] border-t border-white/[0.08] shrink-0">
                <form onSubmit={handleSubmit} className="relative flex items-center">
                  <input
                    type={step === 2 ? "email" : "text"}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={step === 2 ? "Enter your work email..." : "Describe your requirement..."}
                    className="w-full pl-3.5 pr-11 py-2.5 bg-[#08090D] text-[#F2F2F2] placeholder:text-[#6B7080] border border-white/[0.12] focus:border-[#A78BFA] rounded-md outline-none transition-colors text-sm"
                    required
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isTyping}
                    className="absolute right-1.5 w-8 h-8 flex items-center justify-center btn-primary-light rounded-md disabled:opacity-50"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChatAssistant;
