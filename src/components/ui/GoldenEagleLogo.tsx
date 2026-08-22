import React from "react";

interface GoldenEagleLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  withText?: boolean;
}

export const GoldenEagleLogo: React.FC<GoldenEagleLogoProps> = ({
  className = "",
  size = "md",
  withText = true,
}) => {
  const sizeMap = {
    sm: "h-7 w-auto",
    md: "h-9 w-auto",
    lg: "h-14 w-auto",
    xl: "h-24 w-auto",
  };

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Stylized Soaring Eagle in Metallic Gold */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 120 70"
          className={`${sizeMap[size]} filter drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)] transition-transform duration-300 hover:scale-105`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fdf0cd" />
              <stop offset="30%" stopColor="#e5c058" />
              <stop offset="70%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#997a15" />
            </linearGradient>
            <linearGradient id="goldWingLeft" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b89028" />
              <stop offset="50%" stopColor="#f5d77f" />
              <stop offset="100%" stopColor="#ecd06f" />
            </linearGradient>
            <linearGradient id="goldWingRight" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#b89028" />
              <stop offset="50%" stopColor="#f5d77f" />
              <stop offset="100%" stopColor="#ecd06f" />
            </linearGradient>
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Left Wing Layers */}
          <path
            d="M58 46 C 44 42, 24 32, 2 12 C 14 18, 30 26, 44 29 C 28 20, 16 11, 4 4 C 18 10, 36 20, 52 24 C 38 15, 24 7, 12 0 C 28 6, 48 18, 60 32 Z"
            fill="url(#goldWingLeft)"
          />

          {/* Right Wing Layers */}
          <path
            d="M62 46 C 76 42, 96 32, 118 12 C 106 18, 90 26, 76 29 C 92 20, 104 11, 116 4 C 102 10, 84 20, 68 24 C 82 15, 96 7, 108 0 C 92 6, 72 18, 60 32 Z"
            fill="url(#goldWingRight)"
          />

          {/* Eagle Head & Beak Profile */}
          <path
            d="M57 32 C 58 26, 60 22, 64 22 C 68 22, 70 24, 73 26 C 76 27, 80 27, 83 26 C 80 29, 75 31, 71 31 C 67 36, 62 42, 59 48 Z"
            fill="url(#goldGradient)"
          />
          {/* Beak highlight */}
          <path
            d="M74 26 C 77 26.5, 81 26.5, 83 26 C 79 28, 76 29.5, 73 29 Z"
            fill="#fff3b0"
          />

          {/* Eagle Torso & Tail Feathers */}
          <path
            d="M56 42 C 54 48, 52 58, 48 68 C 54 65, 60 63, 66 65 C 62 58, 60 48, 58 42 Z"
            fill="url(#goldGradient)"
          />
        </svg>
      </div>

      {/* Brand Title */}
      {withText && (
        <div className="flex flex-col">
          <span className="font-serif tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-[#fae596] via-[#d4af37] to-[#aa8417] font-semibold text-base sm:text-lg leading-tight uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            WORLD LIBERTY
          </span>
          <span className="text-[9px] tracking-[0.35em] text-zinc-400 uppercase font-mono font-medium">
            FINANCIAL
          </span>
        </div>
      )}
    </div>
  );
};
