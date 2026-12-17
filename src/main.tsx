import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/gowun-batang/latin-400.css";
import "@fontsource-variable/figtree";
import App from "./App";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
