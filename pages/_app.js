import React, { useEffect, useState } from "react";
import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <main role="main" aria-busy={!isClient} tabIndex={-1}>
      {isClient ? <Component {...pageProps} /> : <p aria-live="polite">Loading content...</p>}
    </main>
  );
}

export default MyApp;
