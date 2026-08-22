import React, { createContext, useContext, useState, useEffect } from "react";
import { User } from "../types";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (
    email: string,
    fullName: string,
    password: string,
    country?: string,
    role?: "user" | "admin"
  ) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchDemoUser: (role: "user" | "admin") => void;
  updateUserProfile: (data: Partial<User>) => Promise<boolean>;
  toast: { message: string; type: "success" | "error" | "info" } | null;
  showToast: (message: string, type?: "success" | "error" | "info") => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "info") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Restore stored session if exists
  useEffect(() => {
    const savedUser = localStorage.getItem("wlfi_user");
    const savedToken = localStorage.getItem("wlfi_token");
    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser));
        setToken(savedToken);
      } catch (e) {
        localStorage.removeItem("wlfi_user");
        localStorage.removeItem("wlfi_token");
      }
    } else {
      // Default to guest/unauthenticated so visitor sees Homepage first as requested
      setUser(null);
      setToken(null);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Login failed", "error");
        setIsLoading(false);
        return { success: false, error: data.error };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("wlfi_user", JSON.stringify(data.user));
      localStorage.setItem("wlfi_token", data.token);
      showToast(`Welcome back, ${data.user.full_name}!`, "success");
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      showToast("Network error. Please try again.", "error");
      return { success: false, error: "Network error" };
    }
  };

  const signup = async (
    email: string,
    fullName: string,
    password: string,
    country = "United States",
    role: "user" | "admin" = "user"
  ) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, full_name: fullName, password, country, role }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Signup failed", "error");
        setIsLoading(false);
        return { success: false, error: data.error };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("wlfi_user", JSON.stringify(data.user));
      localStorage.setItem("wlfi_token", data.token);
      showToast("Account created successfully! Welcome to World Liberty.", "success");
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      showToast("Network error during signup.", "error");
      return { success: false, error: "Network error" };
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "williamciti703@gmail.com",
          full_name: "William Citi",
          google_id: "goog_wlfi_99812",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Google login failed", "error");
        setIsLoading(false);
        return { success: false, error: data.error };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("wlfi_user", JSON.stringify(data.user));
      localStorage.setItem("wlfi_token", data.token);
      showToast("Google Authentication successful!", "success");
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      showToast("Google authentication failed.", "error");
      return { success: false, error: "Google auth error" };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("wlfi_user");
    localStorage.removeItem("wlfi_token");
    showToast("Signed out successfully.", "info");
  };

  const switchDemoUser = async (role: "user" | "admin") => {
    if (role === "admin") {
      await login("admin@worldlibertyfinancial.com", "Admin@WLFI2026!");
    } else {
      await login("williamciti703@gmail.com", "User@WLFI2026!");
    }
  };

  const updateUserProfile = async (data: Partial<User>) => {
    if (!user) return false;
    try {
      const res = await fetch("/api/auth/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, ...data }),
      });
      const result = await res.json();
      if (result.user) {
        setUser(result.user);
        localStorage.setItem("wlfi_user", JSON.stringify(result.user));
        showToast("Profile settings updated.", "success");
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin" || user?.role === "super_admin",
        isLoading,
        login,
        signup,
        loginWithGoogle,
        logout,
        switchDemoUser,
        updateUserProfile,
        toast,
        showToast,
      }}
    >
      {children}

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-md ${
              toast.type === "success"
                ? "bg-emerald-950/90 text-emerald-200 border-emerald-500/40"
                : toast.type === "error"
                ? "bg-rose-950/90 text-rose-200 border-rose-500/40"
                : "bg-[#14151a]/95 text-amber-200 border-[#d4af37]/40"
            }`}
          >
            <span className="text-sm font-medium">{toast.message}</span>
            <button
              onClick={() => setToast(null)}
              className="text-xs opacity-60 hover:opacity-100 ml-2"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
