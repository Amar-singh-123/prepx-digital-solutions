import { useState } from "react";
import { Smartphone } from "lucide-react";

interface AppIconThumbProps {
  src?: string;
  alt: string;
  className?: string;
}

const AppIconThumb = ({ src, alt, className = "w-11 h-11" }: AppIconThumbProps) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${className} rounded-md border border-white/[0.12] bg-[#1B1D24] text-[#A78BFA] shrink-0 flex items-center justify-center`}
        aria-label={alt}
      >
        <Smartphone className="w-5 h-5" />
      </div>
    );
  }

  return (
    <div
      className={`${className} rounded-md border border-white/[0.12] bg-[#0C0E13] p-1 shrink-0 overflow-hidden flex items-center justify-center`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain rounded-sm"
      />
    </div>
  );
};

export default AppIconThumb;
