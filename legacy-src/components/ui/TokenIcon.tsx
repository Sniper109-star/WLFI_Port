import React from "react";
import { TokenSymbol } from "../../types";

interface TokenIconProps {
  symbol: TokenSymbol | string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const TokenIcon: React.FC<TokenIconProps> = ({
  symbol,
  size = "md",
  className = "",
}) => {
  const sizeClasses = {
    xs: "w-5 h-5",
    sm: "w-7 h-7",
    md: "w-10 h-10",
    lg: "w-14 h-14",
    xl: "w-20 h-20",
  };

  const normalized = (symbol || "").toUpperCase();

  // 1. OFFICIAL USDT (Tether) VECTOR LOGO
  if (normalized === "USDT") {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-full shrink-0 select-none shadow-[0_0_15px_rgba(38,161,123,0.35)] ${sizeClasses[size]} ${className}`}
        title="Tether (USDT)"
      >
        <svg
          viewBox="0 0 2000 2000"
          className="w-full h-full rounded-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Tether Teal Background */}
          <circle cx="1000" cy="1000" r="1000" fill="#26A17B" />
          
          {/* Inner Ring Glow */}
          <circle cx="1000" cy="1000" r="950" fill="none" stroke="#53C5A2" strokeWidth="20" opacity="0.4" />
          
          {/* Official Tether Insignia */}
          <path
            fill="#FFFFFF"
            d="M1179.9 1086.4v-.2c-6.8.5-42.3 2.6-121.3 2.6-63.1 0-107.5-1.9-123.1-2.6v.2C599.2 1072.5 375 978.1 375 863.7c0-114.4 224.2-208.7 560.5-222.7V400h244.5v241c336.3 14 560.5 108.3 560.5 222.7 0 114.4-224.2 208.8-560.6 222.7zm0-364.3v-.1c-6.8.5-42.3 2.6-121.3 2.6-63.1 0-107.5-1.9-123.1-2.6v.1c-283.4 11.8-436.4 72.6-436.4 141.6 0 69 153 129.8 436.4 141.6v-263.6h244.5v263.6c283.4-11.8 436.4-72.6 436.4-141.6 0-69-153-129.8-436.5-141.6z"
          />
        </svg>
      </div>
    );
  }

  // 2. OFFICIAL USDC (USD Coin by Circle) VECTOR LOGO
  if (normalized === "USDC") {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-full shrink-0 select-none shadow-[0_0_15px_rgba(39,117,202,0.35)] ${sizeClasses[size]} ${className}`}
        title="USD Coin (USDC)"
      >
        <svg
          viewBox="0 0 2000 2000"
          className="w-full h-full rounded-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Circle Deep Blue */}
          <circle cx="1000" cy="1000" r="1000" fill="#2775CA" />
          
          {/* Inner Light Ring */}
          <circle cx="1000" cy="1000" r="950" fill="none" stroke="#5C9FE6" strokeWidth="20" opacity="0.3" />
          
          {/* Outer Curved Ring */}
          <path
            fill="#FFFFFF"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1000 240c419.7 0 760 340.3 760 760s-340.3 760-760 760-760-340.3-760-760 340.3-760 760-760zm0 1380c342.4 0 620-277.6 620-620s-277.6-620-620-620-620 277.6-620 620 277.6 620 620 620z"
          />
          
          {/* Official USDC Dollar Sign Symbol */}
          <path
            fill="#FFFFFF"
            d="M1250 1150c0-135-80-182-240-198-110-12-132-35-132-77 0-42 33-68 97-68 62 0 92 24 106 66 5 12 14 19 26 19h73c14 0 26-12 24-26-17-73-68-125-151-139V620c0-14-12-26-26-26h-68c-14 0-26 12-26 26v99c-99 16-165 82-165 177 0 130 78 177 238 193 109 14 134 33 134 82s-45 76-106 76c-85 0-113-38-125-85-5-14-14-21-28-21h-78c-14 0-26 12-24 26 19 85 73 144 177 163V1480c0 14 12 26 26 26h68c14 0 26-12 26-26v-99c101-16 172-82 172-185z"
          />
        </svg>
      </div>
    );
  }

  // 3. OFFICIAL WLFI (World Liberty Financial Governance Token)
  if (normalized === "WLFI") {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-full shrink-0 select-none shadow-[0_0_18px_rgba(212,175,55,0.45)] border border-[#fae078]/40 ${sizeClasses[size]} ${className}`}
        title="World Liberty Financial (WLFI)"
      >
        <svg
          viewBox="0 0 1000 1000"
          className="w-full h-full rounded-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wlfiBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a1c24" />
              <stop offset="50%" stopColor="#0b0d13" />
              <stop offset="100%" stopColor="#050608" />
            </linearGradient>
            <linearGradient id="wlfiGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff8db" />
              <stop offset="25%" stopColor="#fae078" />
              <stop offset="60%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#87650f" />
            </linearGradient>
            <linearGradient id="wlfiRimGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#73550c" />
              <stop offset="50%" stopColor="#fae078" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
          </defs>

          {/* Obsidian Coin Base */}
          <circle cx="500" cy="500" r="500" fill="url(#wlfiBgGrad)" />

          {/* Outer Luxury Milled Gold Rim */}
          <circle cx="500" cy="500" r="475" fill="none" stroke="url(#wlfiRimGrad)" strokeWidth="24" />
          <circle cx="500" cy="500" r="445" fill="none" stroke="#fae078" strokeWidth="4" strokeDasharray="16 12" opacity="0.7" />
          <circle cx="500" cy="500" r="425" fill="none" stroke="url(#wlfiGoldGrad)" strokeWidth="6" opacity="0.5" />

          {/* World Liberty Financial Stylized Crest Wings & Architectural "W" */}
          {/* Left Wing / Left Stroke of W */}
          <path
            d="M240 320 C280 430, 340 610, 390 730 C405 765, 435 765, 450 730 C480 655, 520 540, 500 480 C480 420, 420 380, 350 360 C290 345, 255 330, 240 320 Z"
            fill="url(#wlfiGoldGrad)"
          />
          {/* Right Wing / Right Stroke of W */}
          <path
            d="M760 320 C720 430, 660 610, 610 730 C595 765, 565 765, 550 730 C520 655, 480 540, 500 480 C520 420, 580 380, 650 360 C710 345, 745 330, 760 320 Z"
            fill="url(#wlfiGoldGrad)"
          />
          {/* Center Pinnacle & Crest Eagle Head Shape */}
          <path
            d="M500 240 L535 340 C525 380, 475 380, 465 340 Z"
            fill="url(#wlfiGoldGrad)"
          />
          <polygon points="500,210 520,260 480,260" fill="#fff9e0" />

          {/* Central Connecting V-Notch */}
          <path
            d="M440 620 L500 480 L560 620 L500 760 Z"
            fill="#fff3b3"
            opacity="0.95"
          />

          {/* Stars & Accents */}
          <circle cx="500" cy="830" r="14" fill="url(#wlfiGoldGrad)" />
          <circle cx="440" cy="820" r="10" fill="url(#wlfiGoldGrad)" opacity="0.8" />
          <circle cx="560" cy="820" r="10" fill="url(#wlfiGoldGrad)" opacity="0.8" />
          <circle cx="385" cy="800" r="8" fill="url(#wlfiGoldGrad)" opacity="0.6" />
          <circle cx="615" cy="800" r="8" fill="url(#wlfiGoldGrad)" opacity="0.6" />
        </svg>
      </div>
    );
  }

  // 4. OFFICIAL USD1 (World Liberty Financial Stablecoin)
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 select-none shadow-[0_0_18px_rgba(212,175,55,0.45)] border border-[#fae078]/40 ${sizeClasses[size]} ${className}`}
      title="World Liberty Dollar (USD1)"
    >
      <svg
        viewBox="0 0 1000 1000"
        className="w-full h-full rounded-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="usd1BgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e2230" />
            <stop offset="50%" stopColor="#0d1017" />
            <stop offset="100%" stopColor="#06070a" />
          </linearGradient>
          <linearGradient id="usd1GoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="25%" stopColor="#fae078" />
            <stop offset="65%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#87650f" />
          </linearGradient>
          <linearGradient id="usd1RimGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fae078" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#694d08" />
          </linearGradient>
        </defs>

        {/* Deep Coin Base */}
        <circle cx="500" cy="500" r="500" fill="url(#usd1BgGrad)" />

        {/* Heavy 24K Gold Outer Rim */}
        <circle cx="500" cy="500" r="475" fill="none" stroke="url(#usd1RimGrad)" strokeWidth="26" />
        <circle cx="500" cy="500" r="445" fill="none" stroke="#fae078" strokeWidth="4" strokeDasharray="14 10" opacity="0.6" />
        <circle cx="500" cy="500" r="425" fill="none" stroke="url(#usd1GoldGrad)" strokeWidth="6" opacity="0.4" />

        {/* USD Arc / Header text */}
        <path
          id="usdArc"
          d="M 280 340 A 260 260 0 0 1 720 340"
          fill="none"
        />
        <text fill="url(#usd1GoldGrad)" fontSize="68" fontWeight="800" fontFamily="sans-serif" letterSpacing="18">
          <textPath href="#usdArc" startOffset="50%" textAnchor="middle">
            USD
          </textPath>
        </text>

        {/* Monumental Gold Roman Serif "1" */}
        <path
          d="M 470 380 L 535 380 L 535 710 L 610 710 L 610 770 L 390 770 L 390 710 L 470 710 Z M 470 470 L 395 530 L 365 475 L 470 380 Z"
          fill="url(#usd1GoldGrad)"
          stroke="#fff4b8"
          strokeWidth="6"
        />

        {/* Base Foundation Bar */}
        <rect x="340" y="785" width="320" height="12" rx="6" fill="url(#usd1GoldGrad)" opacity="0.85" />

        {/* Bottom Laurel Stars */}
        <circle cx="500" cy="855" r="14" fill="url(#usd1GoldGrad)" />
        <circle cx="430" cy="850" r="9" fill="url(#usd1GoldGrad)" opacity="0.8" />
        <circle cx="570" cy="850" r="9" fill="url(#usd1GoldGrad)" opacity="0.8" />
      </svg>
    </div>
  );
};
