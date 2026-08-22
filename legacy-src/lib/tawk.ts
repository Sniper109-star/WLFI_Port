import { User, Claim } from "../types";

/**
 * Tawk.to Live Chat, Visitor Monitoring, and Support Ticketing Service
 */

// Maximize/Open the Tawk.to chat window directly
export const openTawkChat = (context?: { claimId?: string; subject?: string; initialMessage?: string }) => {
  if (typeof window === "undefined") return;

  if (window.Tawk_API) {
    try {
      // Ensure widget is visible and maximized
      if (typeof window.Tawk_API.showWidget === "function") {
        window.Tawk_API.showWidget();
      }
      if (typeof window.Tawk_API.maximize === "function") {
        window.Tawk_API.maximize();
      }

      // Add context tags and events if specified
      if (context?.claimId) {
        window.Tawk_API.addTags?.([`claim-${context.claimId}`, "claim-support"]);
        window.Tawk_API.addEvent?.("Opened_Claim_Support", {
          claimId: context.claimId,
          subject: context.subject || "Claim Assistance",
        });
      }
    } catch (e) {
      console.warn("Tawk.to interaction error:", e);
    }
  } else {
    console.info("Tawk_API is initializing...");
  }
};

// Minimize the Tawk.to chat window
export const minimizeTawkChat = () => {
  if (typeof window !== "undefined" && window.Tawk_API?.minimize) {
    try {
      window.Tawk_API.minimize();
    } catch (e) {
      console.warn("Tawk minimize error:", e);
    }
  }
};

// Toggle chat window open/closed
export const toggleTawkChat = () => {
  if (typeof window !== "undefined" && window.Tawk_API?.toggle) {
    try {
      window.Tawk_API.toggle();
    } catch (e) {
      console.warn("Tawk toggle error:", e);
    }
  }
};

/**
 * Update visitor monitoring profile & ticketing metadata
 */
export const syncTawkVisitor = (user: User | null, claimsSummary?: { totalCount: number; totalAvailableUSD: number }) => {
  if (typeof window === "undefined" || !window.Tawk_API) return;

  try {
    if (user) {
      // 1. Set visitor identification for Live Chat & Ticketing
      if (!window.Tawk_API.visitor) {
        window.Tawk_API.visitor = {};
      }
      window.Tawk_API.visitor.name = user.full_name || user.email;
      window.Tawk_API.visitor.email = user.email;

      // 2. Set rich custom attributes for Real-Time Visitor Monitoring
      const attributes: Record<string, any> = {
        userId: user.id,
        role: user.role,
        country: user.country || "Unspecified",
        kycStatus: user.kyc_status || "verified",
        emailVerified: user.email_verified ? "Yes" : "No",
        portalVersion: "V1.4",
      };

      if (claimsSummary) {
        attributes.totalClaims = claimsSummary.totalCount;
        attributes.availableBalanceUSD = `$${claimsSummary.totalAvailableUSD.toLocaleString()}`;
      }

      if (typeof window.Tawk_API.setAttributes === "function") {
        window.Tawk_API.setAttributes(attributes, (err) => {
          if (err) console.warn("Failed to set Tawk attributes:", err);
        });
      }

      // 3. Add tags for automated visitor filtering in Tawk.to Dashboard
      if (typeof window.Tawk_API.addTags === "function") {
        const tags = [`role-${user.role}`, `kyc-${user.kyc_status || 'verified'}`];
        if (user.role === "admin") tags.push("protocol-admin");
        window.Tawk_API.addTags(tags);
      }
    } else {
      // Guest visitor
      if (window.Tawk_API.visitor) {
        window.Tawk_API.visitor = {
          name: "Guest Investor",
        };
      }
    }
  } catch (e) {
    console.warn("Tawk sync visitor error:", e);
  }
};

/**
 * Log a support or claim event to Tawk.to for real-time monitoring
 */
export const logTawkEvent = (eventName: string, metadata?: Record<string, any>) => {
  if (typeof window !== "undefined" && window.Tawk_API?.addEvent) {
    try {
      window.Tawk_API.addEvent(eventName, metadata);
    } catch (e) {
      console.warn("Failed to log Tawk event:", e);
    }
  }
};
