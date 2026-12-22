import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import { Analytics as XRayAnalytics } from "@hellyeah/x-ray/react";
import { AppShell } from "@/AppShell";
import { XRAY_HOST_URL, XRAY_WEBSITE_ID } from "@/lib/tracking";

const ClientAnalytics = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  if (!ready) return null;
  return (
    <>
      <XRayAnalytics websiteId={XRAY_WEBSITE_ID} hostUrl={XRAY_HOST_URL} />
      <VercelAnalytics />
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AppShell />
    <ClientAnalytics />
  </BrowserRouter>
);

export default App;
