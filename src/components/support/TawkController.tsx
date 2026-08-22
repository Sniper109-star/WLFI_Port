import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { syncTawkVisitor, logTawkEvent } from "../../lib/tawk";
import { useLocation } from "react-router-dom";

export const TawkController: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [tawkReady, setTawkReady] = useState(false);

  useEffect(() => {
    // Check if Tawk is loaded or set onLoad hook
    const checkTawk = () => {
      if (window.Tawk_API) {
        setTawkReady(true);
        if (user) {
          syncTawkVisitor(user);
        }
      }
    };

    if (window.Tawk_API) {
      checkTawk();
    } else {
      const timer = setInterval(() => {
        if (window.Tawk_API) {
          clearInterval(timer);
          checkTawk();
        }
      }, 500);
      return () => clearInterval(timer);
    }
  }, [user]);

  // Sync visitor metadata on user change
  useEffect(() => {
    if (tawkReady && user) {
      syncTawkVisitor(user);
    }
  }, [user, tawkReady]);

  // Track page navigation in Tawk.to for real-time visitor monitoring
  useEffect(() => {
    if (window.Tawk_API?.addEvent) {
      logTawkEvent("Page_View", {
        path: location.pathname,
        user: user?.email || "Guest",
        role: user?.role || "guest",
      });
    }
  }, [location.pathname, user]);

  return null;
};
