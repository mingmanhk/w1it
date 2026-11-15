"use client";

import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only init from localStorage, runs once
      setShowConsent(true);
    }
  }, []);

  // Notifies AnalyticsGate so it can mount/unmount @vercel/analytics
  // immediately, without a reload. Previously nothing listened for this
  // choice at all, so declining had no actual effect on analytics loading.
  const setConsent = (status: "accepted" | "declined") => {
    localStorage.setItem("cookie-consent", status);
    window.dispatchEvent(new CustomEvent("cookie-consent-changed", { detail: status }));
    setShowConsent(false);
  };

  const acceptConsent = () => setConsent("accepted");
  const declineConsent = () => setConsent("declined");

  if (!showConsent) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-navy/95 backdrop-blur-sm text-white p-4 z-50 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-center md:text-left">
          <p className="font-medium">We use cookies to improve your experience</p>
          <p className="text-fg-subtle text-xs mt-1">
            By clicking Accept, you agree to our use of cookies. 
            <a href="/privacy" className="underline hover:text-blue-400 ml-1">Learn more</a>
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={declineConsent}
            className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
          >
            Decline
          </button>
          <button
            onClick={acceptConsent}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
