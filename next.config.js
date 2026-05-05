const path = require("path");

/**
 * Next.js exportPathMap configuration.
 * Maps routes to pages for static export.
 * Dynamic routes are mapped to the Home component with parameters.
 * Ensure that dynamic content rendered in these pages follows IG ARC dynamic content accessibility patterns.
 */
module.exports = {
  trailingSlash: true,
  target: "serverless",
  exportPathMap: async () => {
    return {
      "/home": { page: "/Components/Home" },
      "/simulation": { page: "/Components/Home" },
      "/sectors": { page: "/Components/Home" },
      "/revenue": { page: "/Components/Home" },
      "/performance": { page: "/Components/Home" },
      "/comparision": { page: "/Components/Home" },
      "/sp500": { page: "/Components/Home" },
      "/login": { page: "/Components/Home" },
      "/about": { page: "/Components/Home" },
      // Dynamic routes should be handled carefully in the Home component
      "/top/:num/:type": { page: "/Components/Home" },
      "/companydetails/:name": { page: "/Components/Home" },
    };
  },
};
