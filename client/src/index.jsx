import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { useRegisterSW } from "virtual:pwa-register/react";

function ServiceWorkerHandler() {
  useRegisterSW({
    onNeedRefresh() {
      alert("New content available, click OK to refresh.");
      window.location.reload();
    },
    onOfflineReady() {
      console.log("App ready to work offline!");
    },
  });

  return null;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <ServiceWorkerHandler />
  </React.StrictMode>
);
