const path = require("path");

module.exports = {
  trailingSlash: true,
  target: "serverless",
  exportPathMap: async () => {
    return {
      "/home": { page: "/Components/Home", query: { title: "Home - IG App" } },
      "/simulation": { page: "/Components/Simulation", query: { title: "Simulation - IG App" } },
      "/sectors": { page: "/Components/Sectors", query: { title: "Sectors - IG App" } },
      "/revenue": { page: "/Components/Revenue", query: { title: "Revenue - IG App" } },
      "/performance": { page: "/Components/Performance", query: { title: "Performance - IG App" } },
      "/comparison": { page: "/Components/Comparison", query: { title: "Comparison - IG App" } },
      "/sp500": { page: "/Components/Sp500", query: { title: "S&P 500 - IG App" } },
      "/login": { page: "/Components/Login", query: { title: "Login - IG App" } },
      "/about": { page: "/Components/About", query: { title: "About - IG App" } }
      // Dynamic routes removed from static exportPathMap
    };
  },
};