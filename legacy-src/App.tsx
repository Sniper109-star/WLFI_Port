import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Navbar } from "./components/layout/Navbar";
import { Sidebar } from "./components/layout/Sidebar";
import { Footer } from "./components/layout/Footer";

// Pages
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ClaimsPage } from "./pages/ClaimsPage";
import { ClaimHistoryPage } from "./pages/ClaimHistoryPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SettingsPage } from "./pages/SettingsPage";
import { SupportPage } from "./pages/SupportPage";

// Support & Visitor Tracking
import { TawkController } from "./components/support/TawkController";

// Admin Pages
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminUsersPage } from "./pages/admin/AdminUsersPage";
import { AdminClaimsPage } from "./pages/admin/AdminClaimsPage";
import { AdminDistributionsPage } from "./pages/admin/AdminDistributionsPage";
import { AdminAnalyticsPage } from "./pages/admin/AdminAnalyticsPage";
import { AdminAiAdvisorPage } from "./pages/admin/AdminAiAdvisorPage";
import { AdminAuditPage } from "./pages/admin/AdminAuditPage";

// Protected Route for Authenticated Users
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading: loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07080b] flex items-center justify-center text-white">
        <div className="w-10 h-10 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return <>{children}</>;
};

// Admin Route
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isAdmin, isLoading: loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07080b] flex items-center justify-center text-white">
        <div className="w-10 h-10 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// Portal Layout Container
const PortalLayout: React.FC<{ children: React.ReactNode; mode?: "user" | "admin" }> = ({
  children,
  mode = "user",
}) => {
  return (
    <div className="flex flex-1">
      <Sidebar mode={mode} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full overflow-x-hidden">
        {children}
      </main>
    </div>
  );
};

// Global App Shell
const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#07080b] text-zinc-100 font-sans selection:bg-[#d4af37]/30 selection:text-[#fae078]">
      <TawkController />
      <Navbar />
      <div className="flex-1 flex flex-col">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/support" element={<SupportPage />} />

          {/* Protected User Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <PortalLayout mode="user">
                  <DashboardPage />
                </PortalLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/claims"
            element={
              <ProtectedRoute>
                <PortalLayout mode="user">
                  <ClaimsPage />
                </PortalLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <PortalLayout mode="user">
                  <ClaimHistoryPage />
                </PortalLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <PortalLayout mode="user">
                  <ProfilePage />
                </PortalLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <PortalLayout mode="user">
                  <SettingsPage />
                </PortalLayout>
              </ProtectedRoute>
            }
          />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <PortalLayout mode="admin">
                  <AdminDashboardPage />
                </PortalLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <PortalLayout mode="admin">
                  <AdminUsersPage />
                </PortalLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/claims"
            element={
              <AdminRoute>
                <PortalLayout mode="admin">
                  <AdminClaimsPage />
                </PortalLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/distributions"
            element={
              <AdminRoute>
                <PortalLayout mode="admin">
                  <AdminDistributionsPage />
                </PortalLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <AdminRoute>
                <PortalLayout mode="admin">
                  <AdminAnalyticsPage />
                </PortalLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/ai-advisor"
            element={
              <AdminRoute>
                <PortalLayout mode="admin">
                  <AdminAiAdvisorPage />
                </PortalLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/audit"
            element={
              <AdminRoute>
                <PortalLayout mode="admin">
                  <AdminAuditPage />
                </PortalLayout>
              </AdminRoute>
            }
          />

          {/* Catch All Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}
