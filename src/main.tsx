import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./shared/lib/theme/ThemeContext";
import { AppRouter } from "./app/providers/router";
import { Provider } from "react-redux";
import { store } from "./app/providers/store";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <AppRouter />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
