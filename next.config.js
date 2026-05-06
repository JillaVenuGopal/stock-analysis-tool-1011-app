const path = require("path");

module.exports = {
  trailingSlash: true,
  target: "serverless",
  exportPathMap: async () => {
    return {
      "/home": { page: "/Components/Home", ariaLabel: "Home page" },
      "/simulation": { page: "/Components/Home", ariaLabel: "Simulation page" },
      "/sectors": { page: "/Components/Home", ariaLabel: "Sectors page" },
      "/revenue": { page: "/Components/Home", ariaLabel: "Revenue page" },
      "/performance": { page: "/Components/Home", ariaLabel: "Performance page" },
      "/comparision": { page: "/Components/Home", ariaLabel: "Comparison page" },
      "/sp500": { page: "/Components/Home", ariaLabel: "S&P 500 page" },
      "/login": { page: "/Components/Home", ariaLabel: "Login page" },
      "/about": { page: "/Components/Home", ariaLabel: "About page" },
      "/top/:num/:type": { page: "/Components/Home", ariaLabel: "Top items page" },
      "/companydetails/:name": { page: "/Components/Home", ariaLabel: "Company details page" },
    };
  },
};

// In /Components/Home.jsx (example React component following IG ARC patterns)

import React, { useEffect } from 'react';
import { useRouter } from 'next/router';

const Home = () => {
  const router = useRouter();

  useEffect(() => {
    // Announce route changes for screen readers
    const pageTitle = document.title || 'Page';
    const liveRegion = document.getElementById('aria-live-region');
    if (liveRegion) {
      liveRegion.textContent = `Navigated to ${pageTitle}`;
    }
  }, [router.asPath]);

  return (
    <main role="main" aria-label="Main content">
      <h1 tabIndex={-1}>Welcome to the Home Page</h1>
      {/* Page content here with semantic HTML and IG Design System components */}
      <div id="aria-live-region" aria-live="polite" aria-atomic="true" style={{position: 'absolute', left: '-9999px', height: '1px', width: '1px', overflow: 'hidden'}}></div>
    </main>
  );
};

export default Home;
