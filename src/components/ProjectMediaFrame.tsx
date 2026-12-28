import { useState } from "react";
import * as LucideIcons from "lucide-react";
import { Code2 } from "lucide-react";
import { getDisplayImageUrl, isAppIconUrl } from "@/data/catalog";

interface ProjectMediaFrameProps {
  image?: string;
  title: string;
  category: string;
  iconName?: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
}

export type DetectedMediaKind = "landscape" | "portrait" | "banner" | "icon";

export const isLikelyAppIconProject = (title?: string, imageUrl?: string): boolean => {
  if (isAppIconUrl(imageUrl)) return true;
  if (!title) return false;
  return /nepconnect|chiku\s*cab|shalin[ei]\s*cabs?|ms\s*university|giftaras|liquor\s*manager|ja(?:bm|mb|m)u\s*zoo/i.test(
    title
  );
};

const getLucideIcon = (name?: string) => {
  if (!name) return Code2;
  return (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[name] || Code2;
};

const ProjectMediaFrame = ({
  image,
  title,
  category,
  iconName,
  className = "",
  imgClassName = "",
  aspectClassName = "aspect-[16/10]",
}: ProjectMediaFrameProps) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [mediaKind, setMediaKind] = useState<DetectedMediaKind>(
    isAppIconUrl(image) ? "icon" : "landscape"
  );

  const displayUrl = getDisplayImageUrl(image);
  const IconComp = getLucideIcon(iconName);

  const handleImgLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (!naturalWidth || !naturalHeight) return;

    const ratio = naturalWidth / naturalHeight;
    if (ratio >= 2.2) {
      setMediaKind("banner");
      return;
    }
    if (isAppIconUrl(displayUrl) || (naturalWidth <= 600 && Math.abs(ratio - 1) <= 0.12)) {
      setMediaKind("icon");
      return;
    }
    if (ratio < 0.92) {
      setMediaKind("portrait");
      return;
    }
    setMediaKind("landscape");
  };

  if (imgFailed || !displayUrl) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#14161D] flex flex-col items-center justify-center p-6 text-center ${aspectClassName} ${className}`}
      >
        <div className="w-12 h-12 rounded-md bg-[#1B1D24] border border-white/[0.12] text-[#A78BFA] flex items-center justify-center mb-3">
          <IconComp className="w-6 h-6" />
        </div>
        <span className="font-display text-sm font-bold text-[#F2F2F2] line-clamp-1">
          {title}
        </span>
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#9296A3] mt-1">
          {category}
        </span>
      </div>
    );
  }

  if (mediaKind === "icon") {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#14161D] flex items-center justify-center p-6 ${aspectClassName} ${className}`}
      >
        <div className="flex items-center gap-4 max-w-full">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-md bg-[#08090D] p-1.5 border border-white/[0.12] shrink-0 flex items-center justify-center overflow-hidden shadow-soft-md">
            <img
              src={displayUrl}
              alt={`${title} app icon`}
              referrerPolicy="no-referrer"
              onLoad={handleImgLoad}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain rounded-sm"
            />
          </div>
          <div className="text-left min-w-0">
            <div className="text-[10px] font-mono font-medium uppercase tracking-[0.14em] text-[#A78BFA] mb-1">
              {category}
            </div>
            <div className="font-display text-sm sm:text-base font-bold text-[#F2F2F2] leading-snug line-clamp-2">
              {title}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mediaKind === "banner") {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#14161D] flex items-center justify-center p-6 ${aspectClassName} ${className}`}
      >
        <img
          src={displayUrl}
          alt={`${title} — ${category}`}
          referrerPolicy="no-referrer"
          onLoad={handleImgLoad}
          onError={() => setImgFailed(true)}
          className={`max-w-full max-h-full object-contain ${imgClassName}`}
        />
      </div>
    );
  }

  if (mediaKind === "portrait") {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#14161D] flex items-center justify-center p-6 sm:p-8 ${aspectClassName} ${className}`}
      >
        <img
          src={displayUrl}
          alt={`${title} — ${category}`}
          referrerPolicy="no-referrer"
          onLoad={handleImgLoad}
          onError={() => setImgFailed(true)}
          className={`max-w-full max-h-full object-contain rounded shadow-soft-md ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#14161D] ${aspectClassName} ${className}`}>
      <img
        src={displayUrl}
        alt={`${title} — ${category}`}
        referrerPolicy="no-referrer"
        onLoad={handleImgLoad}
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${imgClassName}`}
      />
    </div>
  );
};

export default ProjectMediaFrame;
