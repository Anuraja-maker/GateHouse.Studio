import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import ArtifactRouter from "./routes/ArtifactRouter.jsx";
import "./styles/index.css";

// Real website → BrowserRouter (clean URLs, prerendered HTML is hydrated).
// claude.ai preview build → ArtifactRouter (hash-based, see routes/ArtifactRouter.jsx).
const IS_PREVIEW = import.meta.env.MODE === "artifact";
const Router = IS_PREVIEW ? ArtifactRouter : BrowserRouter;

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
);

if (!IS_PREVIEW && container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
