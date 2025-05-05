import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { ScrollRevealProvider } from "./hooks/useScrollReveal";

createRoot(document.getElementById("root")!).render(
  <ScrollRevealProvider>
    <App />
  </ScrollRevealProvider>
);
