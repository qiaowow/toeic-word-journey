import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import VocabApp from "../app/VocabApp";
import "../app/globals.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <VocabApp />
  </StrictMode>,
);
