import { useState, useEffect } from "react";
import { X } from "lucide-react";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 12000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookie-consent", "rejected");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-30 max-w-sm w-[calc(100vw-2rem)]">
      <div className="bg-[#101116] border border-white/[0.12] shadow-soft-xl rounded-lg p-5 flex flex-col gap-3 relative">
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          className="absolute top-3.5 right-3.5 text-[#9296A3] hover:text-[#F2F2F2] transition-colors"
          aria-label="Close privacy banner"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="font-display font-bold text-sm text-[#F2F2F2] pr-6">Cookie Preferences</h3>

        <p className="text-xs text-[#9296A3] leading-relaxed">
          We use essential browser storage to preserve navigation and interface preferences.
        </p>

        <div className="flex gap-2.5 mt-1">
          <button
            type="button"
            onClick={handleReject}
            className="flex-1 px-3 py-2 rounded-md btn-secondary-dark font-semibold text-xs"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 px-3 py-2 rounded-md btn-primary-light font-semibold text-xs"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
