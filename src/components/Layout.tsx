import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import FloatingChatAssistant from "./FloatingChatAssistant";
import CookieBanner from "./CookieBanner";
import CyberCursor from "./CyberCursor";
import { PageTransition, ScrollProgressBar } from "./MotionPrimitives";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#08090D] text-[#F2F2F2] flex flex-col relative overflow-x-clip">
      <CyberCursor />
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1 relative z-10">
        <PageTransition routeKey={pathname}>{children}</PageTransition>
      </main>
      <Footer />
      <WhatsAppButton />
      <FloatingChatAssistant />
      <CookieBanner />
    </div>
  );
};

export default Layout;
