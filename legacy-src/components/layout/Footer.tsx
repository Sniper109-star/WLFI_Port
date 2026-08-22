import React from "react";
import { Link } from "react-router-dom";
import { GoldenEagleLogo } from "../ui/GoldenEagleLogo";
import { Shield, Lock, FileText, Globe, Headphones, MessageSquare } from "lucide-react";
import { openTawkChat } from "../../lib/tawk";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-[#1e222d] bg-[#050608] text-zinc-400 text-xs py-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <GoldenEagleLogo size="md" />
            <p className="text-xs text-zinc-400 leading-relaxed mt-2">
              World Liberty Financial (WLFI) token claim management and allocation distribution platform for institutional and community participants.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-mono pt-1">
              <Lock className="w-3.5 h-3.5" />
              <span>TLS 1.3 Bank-Grade Security</span>
            </div>
            <div className="pt-2">
              <button
                onClick={() => openTawkChat()}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-[#d4af37]/60 text-zinc-300 hover:text-white text-[11px] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <MessageSquare className="w-3 h-3 text-[#d4af37]" />
                <span>24/7 Live Protocol Support</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 tracking-wider text-xs uppercase">Platform & Help</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-[#d4af37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/claims" className="hover:text-[#d4af37] transition-colors">
                  Available Claims
                </Link>
              </li>
              <li>
                <Link to="/history" className="hover:text-[#d4af37] transition-colors">
                  Claim History & Records
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#d4af37] transition-colors">
                  Investor Dashboard
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5 text-amber-400 font-medium">
                  <Headphones className="w-3 h-3" />
                  Support & Helpdesk Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Supported Assets */}
          <div>
            <h4 className="text-white font-semibold mb-3 tracking-wider text-xs uppercase">Supported Tokens</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#26a17b]" />
                <span>USDT (Tether USD)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2775ca]" />
                <span>USDC (USD Coin)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
                <span>USD1 (World Liberty Dollar)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#fae078]" />
                <span>WLFI (Governance Token)</span>
              </li>
            </ul>
          </div>

          {/* Compliance & Security */}
          <div>
            <h4 className="text-white font-semibold mb-3 tracking-wider text-xs uppercase">Governance & Security</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Zero Seed Phrase / Key Disclosure</span>
              </li>
              <li className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-zinc-400" />
                <span>Immutable Event Audit Trails</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-zinc-400" />
                <span>Multi-Region Treasury Routing</span>
              </li>
              <li>
                <button
                  onClick={() => openTawkChat()}
                  className="flex items-center gap-2 hover:text-[#d4af37] transition-colors text-left"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Visitor Monitoring & Live Ticket Desk</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-400">
          <p>© {new Date().getFullYear()} World Liberty Financial. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-zinc-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-zinc-300 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-zinc-300 cursor-pointer">Compliance Disclosure</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
