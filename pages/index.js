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

// CSS for .sr-only-focusable (should be included globally or in a CSS module):
// .sr-only-focusable {
//   position: absolute;
//   left: -10000px;
//   top: auto;
//   width: 1px;
//   height: 1px;
//   overflow: hidden;
// }
// .sr-only-focusable:focus, .sr-only-focusable:active {
//   position: static;
//   width: auto;
//   height: auto;
//   overflow: visible;
// }
