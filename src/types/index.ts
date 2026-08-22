export type UserRole = 'user' | 'admin' | 'super_admin';

export type TokenSymbol = 'USDT' | 'USDC' | 'USD1';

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
