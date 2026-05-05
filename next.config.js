const path = require("path");

module.exports = {
  trailingSlash: true,
  target: "serverless",
  exportPathMap: async () => {
    return {
      "/home": { page: "/Components/Home" },
      "/simulation": { page: "/Components/Simulation" },
      "/sectors": { page: "/Components/Sectors" },
      "/revenue": { page: "/Components/Revenue" },
      "/performance": { page: "/Components/Performance" },
      "/comparision": { page: "/Components/Comparision" },
      "/sp500": { page: "/Components/SP500" },
      "/login": { page: "/Components/Login" },
      "/about": { page: "/Components/About" },
      "/top/10/growth": { page: "/Components/Top" },
      "/companydetails/apple": { page: "/Components/CompanyDetails" },
    };
  },
};