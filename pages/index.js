import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

export default function Home() {
  return (
    <main role="main" id="main-content">
      <a href="#main-content" className="ig-skip-link">
        Skip to main content
      </a>
      <App />
    </main>
  );
}
