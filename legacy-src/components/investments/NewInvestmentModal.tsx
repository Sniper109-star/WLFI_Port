import React, { useState, useEffect } from "react";
import {
  X,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Coins,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Calendar,
  DollarSign,
  AlertCircle,
  Clock,
  Zap,
} from "lucide-react";
import { InvestmentPlan, TokenSymbol } from "../../types";
import { TokenIcon } from "../ui/TokenIcon";

interface NewInvestmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  plans: InvestmentPlan[];
  preselectedPlanId?: string | null;
  userId?: string;
  userEmail?: string;
  userName?: string;
}

export const NewInvestmentModal: React.FC<NewInvestmentModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  plans,
  preselectedPlanId,
  userId,
  userEmail,
  userName,
}) => {
  // Steps: 1 = Choose Plan, 2 = Select Token, 3 = Enter Amount, 4 = Confirm, 5 = Active Success
  const [step, setStep] = useState<number>(1);
  const [selectedPlan, setSelectedPlan] = useState<InvestmentPlan | null>(null);
  const [selectedToken, setSelectedToken] = useState<"USDT" | "USDC" | "USD1">("USDT");
  const [amount, setAmount] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [createdInvestment, setCreatedInvestment] = useState<any | null>(null);

  // Initialize selected plan
  useEffect(() => {
    if (isOpen) {
      if (preselectedPlanId) {
        const found = plans.find((p) => p.id === preselectedPlanId && p.is_active);
        if (found) {
          setSelectedPlan(found);
          setStep(2); // Jump straight to token selection if plan preselected
        } else if (plans.length > 0) {
          setSelectedPlan(plans.find((p) => p.is_active) || plans[0]);
          setStep(1);
        }
      } else if (plans.length > 0) {
        setSelectedPlan(plans.find((p) => p.is_active) || plans[0]);
        setStep(1);
      }
      setAmount("");
      setError(null);
      setAgreedToTerms(false);
      setCreatedInvestment(null);
    }
  }, [isOpen, preselectedPlanId, plans]);

  if (!isOpen) return null;

  const numAmount = parseFloat(amount) || 0;
  const weeklyRate = selectedPlan?.weekly_return_rate || 0;
  const weeklyReturnAmount = numAmount * (weeklyRate / 100);
  const monthlyProjected = weeklyReturnAmount * 4;

  const isAmountValid =
    selectedPlan &&
    numAmount >= selectedPlan.min_amount &&
    (selectedPlan.max_amount === null || numAmount <= selectedPlan.max_amount);

  const handleNext = () => {
    setError(null);
    if (step === 1) {
      if (!selectedPlan) {
        setError("Please choose an investment plan to proceed.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedToken) {
        setError("Please select a deposit token.");
        return;
      }
      // Pre-fill a default recommended amount if empty
      if (!amount && selectedPlan) {
        setAmount(selectedPlan.min_amount.toString());
      }
      setStep(3);
    } else if (step === 3) {
      if (!isAmountValid) {
        if (selectedPlan && numAmount < selectedPlan.min_amount) {
          setError(`Minimum deposit for ${selectedPlan.name} is $${selectedPlan.min_amount.toLocaleString()}.`);
        } else if (selectedPlan && selectedPlan.max_amount !== null && numAmount > selectedPlan.max_amount) {
          setError(`Maximum deposit for ${selectedPlan.name} is $${selectedPlan.max_amount.toLocaleString()}.`);
        } else {
          setError("Please enter a valid amount within plan limits.");
        }
        return;
      }
      setStep(4);
    }
  };

  const handleBack = () => {
    setError(null);
    if (step > 1 && step < 5) {
      setStep(step - 1);
    }
  };

  const handleConfirmInvestment = async () => {
    if (!selectedPlan || !isAmountValid || !agreedToTerms) {
      setError("Please agree to the weekly return schedule terms to activate.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/investments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_id: selectedPlan.id,
          token: selectedToken,
          amount: numAmount,
          userId,
          userEmail,
          userName,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to create investment.");
      }

      setCreatedInvestment(data.investment);
      setStep(5); // Active Investment Celebration
      onSuccess();
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Quick preset amount buttons
  const getPresets = () => {
    if (!selectedPlan) return [];
    if (selectedPlan.tier === "Starter") {
      return [50, 100, 250, 500];
    } else if (selectedPlan.tier === "Growth") {
      return [700, 1000, 2000, 3000];
    } else {
      return [5000, 10000, 25000, 50000];
    }
  };

  return (
    <div
      id="new-investment-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget && step !== 5) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#141722] via-[#0e1017] to-[#0a0c10] border border-[#2b3347] rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.85)] text-white overflow-hidden my-6">
        
        {/* Header with Step Stepper */}
        <div className="p-6 border-b border-[#23293a] flex items-center justify-between bg-[#10131d]/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-[#d4af37]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                WLFI Capital Investment
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#fae078] border border-[#d4af37]/40">
                  V1 Engine
                </span>
              </h2>
              <p className="text-xs text-zinc-400">
                Step {step} of 4: {step === 1 && "Choose Your Plan"}
                {step === 2 && "Select Deposit Token"}
                {step === 3 && "Enter Capital Amount"}
                {step === 4 && "Confirm & Activate"}
                {step === 5 && "Investment Activated"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Workflow Progress Bar */}
        {step < 5 && (
          <div className="grid grid-cols-4 border-b border-[#23293a] bg-[#0c0e14] text-[11px] font-medium">
            <div
              className={`py-2 px-3 text-center border-r border-[#23293a] flex items-center justify-center gap-1.5 ${
                step === 1
                  ? "text-[#fae078] bg-[#161a26] border-b-2 border-b-[#d4af37]"
                  : step > 1
                  ? "text-emerald-400"
                  : "text-zinc-500"
              }`}
            >
              <span>1. Choose Plan</span>
            </div>
            <div
              className={`py-2 px-3 text-center border-r border-[#23293a] flex items-center justify-center gap-1.5 ${
                step === 2
                  ? "text-[#fae078] bg-[#161a26] border-b-2 border-b-[#d4af37]"
                  : step > 2
                  ? "text-emerald-400"
                  : "text-zinc-500"
              }`}
            >
              <span>2. Token</span>
            </div>
            <div
              className={`py-2 px-3 text-center border-r border-[#23293a] flex items-center justify-center gap-1.5 ${
                step === 3
                  ? "text-[#fae078] bg-[#161a26] border-b-2 border-b-[#d4af37]"
                  : step > 3
                  ? "text-emerald-400"
                  : "text-zinc-500"
              }`}
            >
              <span>3. Amount</span>
            </div>
            <div
              className={`py-2 px-3 text-center flex items-center justify-center gap-1.5 ${
                step === 4
                  ? "text-[#fae078] bg-[#161a26] border-b-2 border-b-[#d4af37]"
                  : "text-zinc-500"
              }`}
            >
              <span>4. Confirm</span>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: CHOOSE PLAN */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-center sm:text-left">
                <h3 className="text-base font-bold text-white">Select an Investment Tier</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Pick between our high-yield weekly cycle tiers designed for institutional and retail liquidity.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {plans.map((plan) => {
                  const isSelected = selectedPlan?.id === plan.id;
                  const isStarter = plan.tier === "Starter";
                  const isGrowth = plan.tier === "Growth";
                  const isPremium = plan.tier === "Premium";

                  return (
                    <div
                      key={plan.id}
                      onClick={() => {
                        setSelectedPlan(plan);
                        setError(null);
                      }}
                      className={`relative p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? "bg-gradient-to-b from-[#1c2233] to-[#121622] border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.25)] ring-1 ring-[#d4af37]"
                          : "bg-[#11141d]/80 border-[#262c3e] hover:border-zinc-500 hover:bg-[#151924]"
                      }`}
                    >
                      {/* Popular / Recommended Tag */}
                      {isGrowth && (
                        <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#fae078] to-[#d4af37] text-black shadow-sm">
                          Most Popular
                        </span>
                      )}
                      {isPremium && (
                        <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-purple-500/80 text-white shadow-sm">
                          VIP Tier
                        </span>
                      )}

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-base font-bold text-white flex items-center gap-1.5">
                            {plan.badge}
                          </span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />}
                        </div>

                        {/* Weekly Return Rate Highlight */}
                        <div className="my-2 p-2 rounded-lg bg-black/40 border border-[#2b3347] text-center">
                          <div className="text-2xl font-extrabold text-[#fae078] font-mono">
                            {plan.weekly_return_rate}%
                          </div>
                          <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">
                            Weekly Return
                          </div>
                        </div>

                        {/* Deposit Range */}
                        <div className="text-xs text-zinc-300 font-medium mt-2">
                          <span className="text-zinc-500 block text-[10px]">DEPOSIT RANGE</span>
                          <span className="text-white font-mono font-semibold">
                            ${plan.min_amount.toLocaleString()} –{" "}
                            {plan.max_amount !== null ? `$${plan.max_amount.toLocaleString()}` : "Unlimited"}
                          </span>
                        </div>

                        <p className="text-[11px] text-zinc-400 leading-relaxed mt-2 line-clamp-3">
                          {plan.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#23293a] flex items-center justify-between text-[10px] text-zinc-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#d4af37]" />
                          Weekly Cycle (7D)
                        </span>
                        <span className="text-emerald-400 font-mono">Instant Payout</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT TOKEN */}
          {step === 2 && selectedPlan && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  Select Deposit Asset for {selectedPlan.badge}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Choose the stablecoin currency to fund your weekly return contract.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {(["USDT", "USDC", "USD1"] as const).map((token) => {
                  const isSelected = selectedToken === token;
                  const names: Record<string, string> = {
                    USDT: "Tether USD",
                    USDC: "USD Coin (Circle)",
                    USD1: "World Liberty Dollar",
                  };

                  return (
                    <div
                      key={token}
                      onClick={() => {
                        setSelectedToken(token);
                        setError(null);
                      }}
                      className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col items-center text-center gap-2 ${
                        isSelected
                          ? "bg-gradient-to-b from-[#1e2538] to-[#121624] border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.25)] ring-1 ring-[#d4af37]"
                          : "bg-[#11141d]/80 border-[#262c3e] hover:border-zinc-500 hover:bg-[#151924]"
                      }`}
                    >
                      <TokenIcon symbol={token} size="md" />
                      <div>
                        <span className="font-bold text-white block text-sm">{token}</span>
                        <span className="text-[11px] text-zinc-400">{names[token]}</span>
                      </div>

                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full mt-1 ${
                          isSelected
                            ? "bg-[#d4af37]/20 text-[#fae078] border border-[#d4af37]/40"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        1:1 USD Pegged
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-xl bg-[#101420] border border-[#262e42] flex items-center justify-between text-xs">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Protocol Treasury Protection:
                </span>
                <span className="text-zinc-200 font-mono">Isolated Contract Vaults</span>
              </div>
            </div>
          )}

          {/* STEP 3: ENTER AMOUNT */}
          {step === 3 && selectedPlan && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-white">Enter Capital Allocation</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Plan Range: ${selectedPlan.min_amount.toLocaleString()} –{" "}
                  {selectedPlan.max_amount !== null ? `$${selectedPlan.max_amount.toLocaleString()}` : "Unlimited"}{" "}
                  {selectedToken}
                </p>
              </div>

              {/* Amount Input with Token Badge */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <DollarSign className="w-5 h-5 text-zinc-400" />
                </div>
                <input
                  type="number"
                  min={selectedPlan.min_amount}
                  max={selectedPlan.max_amount || undefined}
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setError(null);
                  }}
                  placeholder={`Min ${selectedPlan.min_amount}`}
                  className="w-full pl-10 pr-24 py-3.5 bg-black/60 border border-[#2b3347] focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] rounded-xl text-lg font-bold font-mono text-white placeholder:text-zinc-600 outline-none transition-all"
                />
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center gap-1.5 pointer-events-none">
                  <TokenIcon symbol={selectedToken} size="xs" />
                  <span className="text-xs font-bold text-zinc-200">{selectedToken}</span>
                </div>
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-zinc-400 mr-1">Presets:</span>
                {getPresets().map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmount(preset.toString());
                      setError(null);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all border ${
                      numAmount === preset
                        ? "bg-[#d4af37] text-black font-bold border-[#d4af37]"
                        : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white"
                    }`}
                  >
                    ${preset.toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Live Yield & Calculation Projection Card */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#121624] via-[#0d1018] to-[#090b10] border border-[#2a3246] space-y-3">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#d4af37]" />
                    Weekly Return Rate ({selectedPlan.weekly_return_rate}%):
                  </span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">
                    +${weeklyReturnAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {selectedToken} / wk
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-400 pt-2 border-t border-zinc-800/80">
                  <span>4-Week Projected Earnings:</span>
                  <span className="font-mono text-[#fae078] font-bold">
                    +${monthlyProjected.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {selectedToken}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-400 pt-2 border-t border-zinc-800/80">
                  <span>Duration & Compounding:</span>
                  <span className="text-zinc-300">Weekly Cycle (Disburses every 7 days)</span>
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Internal Reference / Note (Optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Q3 Growth Vault Allocation"
                  className="w-full px-3 py-2 bg-black/40 border border-zinc-800 rounded-lg text-xs text-white placeholder:text-zinc-600 outline-none focus:border-zinc-500"
                />
              </div>
            </div>
          )}

          {/* STEP 4: CONFIRMATION SUMMARY */}
          {step === 4 && selectedPlan && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="inline-flex p-3 rounded-2xl bg-amber-950/70 border border-amber-500/40 text-[#d4af37] mb-2">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-white">Review & Confirm Investment</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Verify your capital allocation and weekly return schedule terms below.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0f121a] border border-[#282f42] divide-y divide-zinc-800/80 text-xs">
                <div className="py-2.5 flex justify-between items-center">
                  <span className="text-zinc-400">Plan Tier</span>
                  <span className="font-bold text-white flex items-center gap-1.5">
                    {selectedPlan.badge}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between items-center">
                  <span className="text-zinc-400">Selected Deposit Asset</span>
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <TokenIcon symbol={selectedToken} size="xs" />
                    {selectedToken}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between items-center">
                  <span className="text-zinc-400">Capital Invested</span>
                  <span className="font-bold font-mono text-base text-white">
                    ${numAmount.toLocaleString()} {selectedToken}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between items-center">
                  <span className="text-zinc-400">Weekly Return Yield ({selectedPlan.weekly_return_rate}%)</span>
                  <span className="font-bold font-mono text-emerald-400 text-sm">
                    +${weeklyReturnAmount.toLocaleString()} {selectedToken} / week
                  </span>
                </div>
                <div className="py-2.5 flex justify-between items-center">
                  <span className="text-zinc-400">Duration Cycle</span>
                  <span className="text-zinc-300">Weekly (7-Day settlement interval)</span>
                </div>
                <div className="py-2.5 flex justify-between items-center">
                  <span className="text-zinc-400">First Return Payout Date</span>
                  <span className="font-mono text-[#fae078] font-medium flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(Date.now() + 7 * 86400000).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-black/40 border border-zinc-800 cursor-pointer text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 rounded border-zinc-700 text-[#d4af37] focus:ring-[#d4af37]"
                />
                <span>
                  I authorize this capital allocation into the World Liberty Financial yield engine and agree to the 7-day compounding return schedule.
                </span>
              </label>
            </div>
          )}

          {/* STEP 5: CELEBRATORY ACTIVE INVESTMENT STATE */}
          {step === 5 && createdInvestment && (
            <div className="py-4 text-center space-y-4">
              <div className="inline-flex p-4 rounded-full bg-emerald-950/80 border-2 border-emerald-500 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)] animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">
                  TRANSACTION CONFIRMED
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1">
                  Investment Active & Accruing Yield!
                </h3>
                <p className="text-xs text-zinc-300 max-w-md mx-auto mt-1 leading-relaxed">
                  Your ${createdInvestment.amount.toLocaleString()} {createdInvestment.token} allocation in{" "}
                  <strong>{createdInvestment.plan_name}</strong> is now live.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0f121a] border border-[#2b3347] max-w-md mx-auto text-xs space-y-2 font-mono text-left">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Investment ID:</span>
                  <span className="text-[#fae078] font-bold">{createdInvestment.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Weekly Return:</span>
                  <span className="text-emerald-400 font-bold">
                    +${createdInvestment.weekly_expected_earning.toLocaleString()} {createdInvestment.token} / wk
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Next Return Date:</span>
                  <span className="text-white">
                    {new Date(createdInvestment.next_return_date).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 px-6 rounded-xl font-bold text-sm text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-lg transition-all"
              >
                View in Investment Dashboard
              </button>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        {step < 5 && (
          <div className="p-5 border-t border-[#23293a] bg-[#10131d]/80 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="py-2.5 px-4 rounded-xl font-medium text-xs text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-700 hover:border-zinc-500 transition-colors flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 rounded-xl font-medium text-xs text-zinc-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="py-2.5 px-6 rounded-xl font-semibold text-xs text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-md transition-all flex items-center gap-2"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmInvestment}
                disabled={loading || !agreedToTerms}
                className="py-2.5 px-6 rounded-xl font-bold text-xs text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-black/60 border-t-transparent rounded-full animate-spin" />
                    <span>Activating Contract...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Confirm & Activate Investment</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
