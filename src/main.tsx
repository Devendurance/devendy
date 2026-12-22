import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Prerendered HTML is static, crawlable first paint; the client app then mounts over it.
createRoot(document.getElementById("root")!).render(<App />);
