import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { App } from "./App";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <TooltipProvider delayDuration={350}>
        <App />
      </TooltipProvider>
    </HashRouter>
  </StrictMode>,
);
