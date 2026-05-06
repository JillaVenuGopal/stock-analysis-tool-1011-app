import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

export default function Home() {
  return (
    <main role="main" tabIndex={-1} aria-label="Main content">
      <a href="#main-content" className="sr-only-focusable">Skip to main content</a>
      <div id="main-content">
        <App />
      </div>
    </main>
  );
}
