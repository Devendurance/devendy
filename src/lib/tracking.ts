import { cv, track } from "@hellyeah/x-ray";

export const XRAY_WEBSITE_ID = "01a25c29-984f-7000-8585-6b7d3bee4ed9";
export const XRAY_HOST_URL = "https://xray.hellyeahai.com";

declare global {
  interface Window {
    _hy?: unknown[];
  }
}

export const identifyLead = (email: string) => {
  if (typeof window === "undefined") return;
  const queue = (window._hy = window._hy || []);
  queue.push(["identify", { email }]);
};

export const trackRegistrationComplete = () => {
  track(cv.registrationComplete);
};
