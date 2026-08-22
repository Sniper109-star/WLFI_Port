import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { openTawkChat, logTawkEvent } from "../lib/tawk";
import { Claim } from "../types";
import {
  Headphones,
  MessageSquare,
  Ticket,
  ShieldCheck,
  Zap,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Sparkles,
  ExternalLink,
  Send,
  AlertCircle,
  FileCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

export const SupportPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [selectedClaimId, setSelectedClaimId] = useState<string>("");
  const [ticketCategory, setTicketCategory] = useState<string>("claim_status");
  const [ticketSubject, setTicketSubject] = useState<string>("");
  const [ticketMessage, setTicketMessage] = useState<string>("");
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Fetch user claims if authenticated for easy ticket linking
  useEffect(() => {
    if (isAuthenticated) {
      fetch("/api/claims/my")
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => setClaims(data))
        .catch(() => {});
    }
  }, [isAuthenticated]);

  const handleStartLiveChat = () => {
    logTawkEvent("User_Clicked_LiveChat_Button", {
      userId: user?.id,
      category: ticketCategory,
      claimId: selectedClaimId || "None",
    });
    openTawkChat({
      claimId: selectedClaimId || undefined,
      subject: ticketSubject || "Live Support Inquiry",
      initialMessage: ticketMessage || undefined,
    });
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) return;

    logTawkEvent("Support_Ticket_Created", {
      category: ticketCategory,
      subject: ticketSubject,
      message: ticketMessage,
      claimId: selectedClaimId || "None",
      user: user?.email || "Guest",
    });

    // Launch Tawk live chat with the prefilled ticket payload
    openTawkChat({
      claimId: selectedClaimId || undefined,
      subject: `[${ticketCategory.toUpperCase()}] ${ticketSubject}`,
      initialMessage: `Ticket Category: ${ticketCategory}\nClaim ID: ${selectedClaimId || 'N/A'}\nSubject: ${ticketSubject}\nDetails:\n${ticketMessage}`,
    });

    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setTicketSubject("");
      setTicketMessage("");
    }, 4000);
  };

  const faqs = [
    {
      q: "How does the token claim review and distribution pipeline work?",
      a: "When you submit a claim for USDT, USDC, USD1, or WLFI, the request is cryptographically registered and routed to the treasury review pipeline. Authorized administrators verify eligibility criteria, and once approved, a permanent settlement transaction reference is issued to your ledger.",
    },
    {
      q: "Do I need to connect a Web3 wallet or disclose private keys?",
      a: "No. The WLFI Claim Portal operates via secure web authentication and treasury dispatch. You will never be asked to share your private keys, seed phrases, or sign blind transactions.",
    },
    {
      q: "How fast are support tickets and live chats answered?",
      a: "Our Tawk.to-powered Live Support is monitored 24/7 by dedicated allocation specialists and compliance officers. Average live chat response time is under 2 minutes.",
    },
    {
      q: "What should I do if my claim is marked 'Under Review'?",
      a: "Claims undergoing standard compliance and risk velocity audits remain in 'Under Review' status for 12–24 hours. You can initiate a Live Support chat below with your Claim ID for expedited review.",
    },
    {
      q: "Can I submit support tickets regarding multiple tokens simultaneously?",
      a: "Yes. In the support ticket form below, select the relevant Claim ID or specify multiple token allocations (USDT, USDC, USD1, WLFI) in the description.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#07080b] text-zinc-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0d0f15] via-[#121520] to-[#0d0f15] border border-[#232738] p-6 sm:p-10 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-[#d4af37]/10 via-[#fae078]/5 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/30 text-[#fae078] text-xs font-mono">
                <Headphones className="w-3.5 h-3.5" />
                <span>24/7 Global Protocol Support</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Support & Helpdesk Center
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
                Connect with our live protocol specialists for real-time visitor monitoring, institutional support ticketing, and instant claim dispute resolutions.
              </p>
            </div>

            {/* Quick Live Chat Launch Button */}
            <div className="shrink-0">
              <button
                onClick={handleStartLiveChat}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-xs text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Launch Live Chat Now</span>
              </button>
            </div>
          </div>

          {/* Real-Time Visitor Monitoring Status Bar */}
          <div className="mt-8 pt-6 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <span className="text-zinc-400 block text-[11px]">Live Agent Status</span>
                <span className="text-white font-semibold">Online & Ready</span>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <div>
                <span className="text-zinc-400 block text-[11px]">Visitor Monitoring</span>
                <span className="text-white font-semibold">TLS 1.3 Encrypted Session</span>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <Clock className="w-4 h-4 text-blue-400" />
              <div>
                <span className="text-zinc-400 block text-[11px]">Average Response Time</span>
                <span className="text-white font-semibold">&lt; 2 Minutes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Support Ticketing Form + Quick Help Options */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Create Support Ticket (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0c0e14] border border-[#1f2433] shadow-xl">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-950/50 border border-amber-500/30 text-[#d4af37]">
                    <Ticket className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Submit Support Ticket</h2>
                    <p className="text-xs text-zinc-400">
                      Dispatched instantly to our Tawk.to helpdesk queue
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-zinc-800 text-zinc-300">
                  Priority Queue
                </span>
              </div>

              {submittedSuccess && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-3 animate-in fade-in">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-semibold block">Ticket Dispatched Successfully!</span>
                    Your inquiry has been logged in Tawk.to. A support specialist has been assigned to your session.
                  </div>
                </div>
              )}

              <form onSubmit={handleTicketSubmit} className="space-y-4">
                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Inquiry Category
                  </label>
                  <select
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="claim_status">Claim Status & Review Speed</option>
                    <option value="allocation_discrepancy">Token Allocation Discrepancy (USDT/USDC/USD1/WLFI)</option>
                    <option value="kyc_verification">Identity & KYC Verification</option>
                    <option value="distribution_settlement">Distribution Reference & Settlement</option>
                    <option value="technical_bug">Technical Bug or Navigation Issue</option>
                    <option value="institutional_inquiry">Institutional & High-Volume Inquiry</option>
                  </select>
                </div>

                {/* Related Claim Selector (if user has claims) */}
                {claims.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Link Specific Claim (Optional)
                    </label>
                    <select
                      value={selectedClaimId}
                      onChange={(e) => setSelectedClaimId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="">-- No specific claim --</option>
                      {claims.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id} • {c.token} ({c.amount.toLocaleString()}) • Status: {c.status}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Subject Field */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Inquiring about claim settlement confirmation"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                {/* Message Body */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Detailed Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Please explain the details of your inquiry, transaction references, or token questions..."
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] resize-none"
                  />
                </div>

                {/* Form Actions */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[11px] text-zinc-500">
                    {isAuthenticated ? `Logged in as ${user?.email}` : "Guest visitor mode"}
                  </span>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleStartLiveChat}
                      className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-700 hover:border-zinc-500 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Live Chat</span>
                    </button>

                    <button
                      type="submit"
                      className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl text-xs font-semibold text-[#1a1402] bg-gradient-to-r from-[#fae078] to-[#d4af37] hover:brightness-110 transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Ticket</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Interactive Quick Support Channels & Tools (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Live Chat Direct Card */}
            <div className="p-6 rounded-2xl bg-[#0c0e14] border border-[#1f2433] space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-950/60 border border-blue-500/30 text-blue-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Instant Live Chat</h3>
                  <p className="text-xs text-zinc-400">Tawk.to Visitor & Claim Desk</p>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Need immediate help with your account, claims submission, or settlement receipts? Start an encrypted real-time chat with our support team now.
              </p>
              <button
                onClick={handleStartLiveChat}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <Zap className="w-4 h-4" />
                <span>Open Live Chat Window</span>
              </button>
            </div>

            {/* Verification & Safety Notice */}
            <div className="p-6 rounded-2xl bg-[#0c0e14] border border-amber-500/20 space-y-3">
              <div className="flex items-center gap-2 text-[#d4af37] font-semibold text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>Protocol Security Guarantee</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Official World Liberty Financial representatives will <strong>NEVER</strong> ask you for private keys, passwords, or recovery phrases. Always ensure you are on the verified protocol domain.
              </p>
            </div>

            {/* Quick Links */}
            <div className="p-6 rounded-2xl bg-[#0c0e14] border border-[#1f2433] space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Self-Service Portals
              </h3>
              <div className="space-y-2 text-xs">
                <Link
                  to="/claims"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-300 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-emerald-400" />
                    Review Available Claims
                  </span>
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </Link>
                <Link
                  to="/history"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-300 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-400" />
                    Check Settlement Ledger
                  </span>
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs Section */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0c0e14] border border-[#1f2433] space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-950/60 border border-amber-500/30 text-[#d4af37]">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Frequently Asked Questions</h2>
              <p className="text-xs text-zinc-400">
                Common questions regarding token allocations, distribution, and security
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/40 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-zinc-800/40 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#d4af37] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-zinc-400 leading-relaxed border-t border-zinc-800/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
