import React from "react";
import { TokenSymbol } from "../../types";

interface TokenIconProps {
  symbol: TokenSymbol;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const TokenIcon: React.FC<TokenIconProps> = ({
  symbol,
  size = "md",
  className = "",
}) => {
  const sizeClasses = {
    sm: "w-7 h-7 text-xs",
    md: "w-11 h-11 text-base",
    lg: "w-16 h-16 text-xl",
    xl: "w-20 h-20 text-2xl",
  };

  if (symbol === "USDT") {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-full bg-[#26a17b] text-white font-bold shadow-[0_0_15px_rgba(38,161,123,0.35)] shrink-0 select-none ${sizeClasses[size]} ${className}`}
      >
        <svg
          viewBox="0 0 32 32"
          className="w-3/5 h-3/5 fill-white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.922 17.383v-.002c-.11.008-.677.042-1.942.042-1.01 0-1.721-.03-1.971-.042v.003C9.588 17.16 6 15.65 6 13.82c0-1.83 3.588-3.34 8.009-3.563V6.2h3.913v4.056C22.343 10.48 25.93 11.99 25.93 13.82c0 1.83-3.587 3.34-8.008 3.563zm0-5.83v-.001c-.11.008-.677.042-1.942.042-1.01 0-1.721-.03-1.971-.042v.002C10.748 11.417 8.3 12.39 8.3 13.562c0 1.173 2.448 2.146 5.709 2.209v-4.218h3.913v4.218c3.261-.063 5.709-1.036 5.709-2.209 0-1.172-2.448-2.145-5.709-2.209zM16 30C8.268 30 2 23.732 2 16S8.268 2 16 2s14 6.268 14 14-6.268 14-14 14z" />
        </svg>
      </div>
    );
  }

  if (symbol === "USDC") {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-full bg-[#2775ca] text-white font-bold shadow-[0_0_15px_rgba(39,117,202,0.35)] shrink-0 select-none ${sizeClasses[size]} ${className}`}
      >
        <svg
          viewBox="0 0 32 32"
          className="w-3/5 h-3/5 fill-white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm0 25.667C9.556 27.667 4.333 22.444 4.333 16S9.556 4.333 16 4.333 27.667 9.556 27.667 16 22.444 27.667 16 27.667zm1.167-18.667h-2.334v2.035a5.534 5.534 0 00-3.774 2.298l1.968 1.408a3.15 3.15 0 012.339-1.373c1.284 0 2.067.755 2.067 1.633 0 2.217-6.067 1.488-6.067 5.766 0 2.263 1.657 4.025 3.774 4.417v2.116h2.334V23.18a5.617 5.617 0 004.287-2.735l-2.025-1.365a3.3 3.3 0 01-2.695 1.77c-1.33 0-2.123-.747-2.123-1.634 0-2.286 6.067-1.575 6.067-5.833 0-2.146-1.563-3.862-3.824-4.321V9z" />
        </svg>
      </div>
    );
  }

  // USD1 Token (Gold coin with prominent "1")
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#ffd700] via-[#d4af37] to-[#8a6e13] text-black font-extrabold shadow-[0_0_15px_rgba(212,175,55,0.4)] border border-[#fff2a8]/50 shrink-0 select-none ${sizeClasses[size]} ${className}`}
    >
      <div className="flex items-center justify-center w-full h-full rounded-full bg-gradient-to-tr from-[#c49a1e]/80 to-[#fae078]/80 text-[#201704]">
        <span className="font-serif font-black tracking-tighter drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]">
          1
        </span>
      </div>
    </div>
  );
};
