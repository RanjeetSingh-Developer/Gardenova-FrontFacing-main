/* react-slick uses matchMedia.addListener, which modern browsers removed */
if (typeof window !== "undefined" && window.matchMedia) {
  const nativeMatchMedia = window.matchMedia.bind(window);
  window.matchMedia = (query) => {
    const mql = nativeMatchMedia(query);
    if (typeof mql.addListener !== "function") {
      mql.addListener = (cb) => mql.addEventListener("change", cb);
      mql.removeListener = (cb) => mql.removeEventListener("change", cb);
    }
    return mql;
  };
}

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";
import { HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <HelmetProvider>
      <App />
      </HelmetProvider>
    </BrowserRouter>
  </StrictMode>
);
