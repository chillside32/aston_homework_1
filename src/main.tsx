import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./shared/lib/theme/ThemeContext";
import { AppRouter } from "./app/providers/router";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  </StrictMode>
);
