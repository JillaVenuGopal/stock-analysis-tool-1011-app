import React, { useEffect, useRef } from "react";
import App from "./App";

export default function Home() {
  const mainRef = useRef(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.focus();
    }
  }, []);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      ref={mainRef}
      role="main"
      aria-label="Application Main Content"
    >
      <App />
    </main>
  );
}
