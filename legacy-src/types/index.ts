export type UserRole = 'user' | 'admin' | 'super_admin';

export type TokenSymbol = 'USDT' | 'USDC' | 'USD1' | 'WLFI';

export type ClaimStatus =
  | 'Available'
  | 'Submitted'
  | 'Under Review'
  | 'Approved'
  | 'Processing'
  | 'Distributed'
  | 'Rejected';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  email_verified: boolean;
  created_at: string;
  updated_at: string;
  avatar_url?: string;
  country?: string;
  kyc_status?: 'verified' | 'pending' | 'unverified';
}

export interface Claim {
  id: string;
  user_id: string;
  user_email: string;
  user_name: string;
  token: TokenSymbol;
  amount: number;
  status: ClaimStatus;
  eligibility_status: 'Eligible' | 'Restricted' | 'Pending Review';
  submitted_at: string | null;
  approved_at: string | null;
  distributed_at: string | null;
  distribution_reference: string | null;
  internal_notes?: string;
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
}

export interface ClaimEvent {
  id: string;
  claim_id: string;
  event_type: 'created' | 'submitted' | 'reviewed' | 'approved' | 'rejected' | 'processing' | 'distributed' | 'note_added';
  previous_status: ClaimStatus | null;
  new_status: ClaimStatus;
  admin_id: string | null;
  admin_name: string | null;
  notes: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  user_email: string;
  action: 'LOGIN' | 'SIGNUP' | 'LOGOUT' | 'CLAIM_SUBMISSION' | 'CLAIM_APPROVAL' | 'CLAIM_REJECTION' | 'DISTRIBUTION_UPDATE' | 'ADMIN_CHANGE' | 'USER_STATUS_CHANGE' | 'CLAIM_ALLOCATION' | 'AI_ANALYSIS';
  details: string;
  ip_address: string;
  metadata?: Record<string, any>;
  created_at: string;
}

export interface PlatformAnalytics {
  total_users: number;
  active_users: number;
  total_claims: number;
  pending_claims: number;
  approved_claims: number;
  processing_claims: number;
  distributed_claims: number;
  rejected_claims: number;
  total_usdt_amount: number;
  total_usdc_amount: number;
  total_usd1_amount: number;
  distributed_usdt_amount: number;
  distributed_usdc_amount: number;
  distributed_usd1_amount: number;
  pending_usdt_amount: number;
  pending_usdc_amount: number;
  pending_usd1_amount: number;
  claims_submitted_today: number;
  recent_activity_count: number;
}

export interface TokenMetadata {
  symbol: TokenSymbol;
  name: string;
  description: string;
  color: string;
  bgGlow: string;
  decimals: number;
  contractStandard: string;
  chain: string;
  iconBg: string;
}

// ----------------------------------------------------
// INVESTMENT ENGINE V1 TYPES
// ----------------------------------------------------
export type InvestmentTier = 'Starter' | 'Growth' | 'Premium';
export type InvestmentStatus = 'Active' | 'Pending' | 'Completed' | 'Rejected' | 'Cancelled';

export interface InvestmentPlan {
  id: string;
  name: string;
  tier: InvestmentTier;
  badge: string;
  min_amount: number;
  max_amount: number | null; // null for unlimited
  supported_tokens: ('USDT' | 'USDC' | 'USD1')[];
  weekly_return_rate: number; // e.g. 20 for 20% weekly
  duration_days: number; // e.g. 7 for weekly cycle
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface InvestmentPayout {
  id: string;
  investment_id: string;
  cycle_number: number;
  amount: number;
  token: 'USDT' | 'USDC' | 'USD1';
  payout_date: string;
  status: 'Paid' | 'Scheduled';
  tx_reference: string;
}

export interface Investment {
  id: string;
  user_id: string;
  user_email: string;
  user_name: string;
  plan_id: string;
  plan_name: string;
  plan_tier: InvestmentTier;
  token: 'USDT' | 'USDC' | 'USD1';
  amount: number;
  weekly_return_rate: number;
  weekly_expected_earning: number;
  total_earned: number;
  status: InvestmentStatus;
  start_date: string;
  next_return_date: string;
  last_return_payout_at: string | null;
  completed_at: string | null;
  cycles_completed: number;
  payout_history: InvestmentPayout[];
  internal_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface InvestmentDashboardStats {
  total_invested: number;
  active_investments_count: number;
  total_weekly_earnings: number;
  next_return_date: string | null;
  total_earned_to_date: number;
  token_breakdown: {
    usdt: number;
    usdc: number;
    usd1: number;
  };
}
