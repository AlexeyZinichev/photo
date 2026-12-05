import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PhotoManager } from "./components/PhotoManager.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PhotoManager />
  </StrictMode>
);
