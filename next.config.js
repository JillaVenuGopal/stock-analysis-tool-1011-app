const path = require("path");

module.exports = {
  trailingSlash: true,
  target: "serverless",
  exportPathMap: async () => {
    return {
      "/home": { page: "/Components/Home", query: { title: "Home - IG" } },
      "/simulation": { page: "/Components/Home", query: { title: "Simulation - IG" } },
      "/sectors": { page: "/Components/Home", query: { title: "Sectors - IG" } },
      "/revenue": { page: "/Components/Home", query: { title: "Revenue - IG" } },
      "/performance": { page: "/Components/Home", query: { title: "Performance - IG" } },
      "/comparision": { page: "/Components/Home", query: { title: "Comparison - IG" } },
      "/sp500": { page: "/Components/Home", query: { title: "S&P 500 - IG" } },
      "/login": { page: "/Components/Home", query: { title: "Login - IG" } },
      "/about": { page: "/Components/Home", query: { title: "About - IG" } },
      "/top/1/type1": { page: "/Components/Home", query: { title: "Top 1 Type1 - IG" } },
      "/top/2/type2": { page: "/Components/Home", query: { title: "Top 2 Type2 - IG" } },
      "/companydetails/samplecompany": { page: "/Components/Home", query: { title: "Company Details - Sample Company - IG" } },
    };
  },
};