const axios = require("axios");

/**
 * API handler to fetch company details.
 * Supports optional 'company' query parameter (case-insensitive).
 * Returns JSON with appropriate status codes and error messages.
 */
export default async (req, res, next) => {
  try {
    let company = req.query["company"];

    // Validate input: if company is provided, ensure it's a string and sanitize
    if (company !== undefined && typeof company !== "string") {
      return res.status(400).json({ error: "Invalid 'company' query parameter" });
    }

    const companydetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companies.json";

    const response = await axios.get(companydetailsURL, {
      headers: { Accept: "application/json" }
    });

    if (response.status !== 200) {
      return res.status(502).json({ error: "Failed to fetch company data" });
    }

    const companies = response.data;

    if (!company) {
      // Return full list
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      return res.status(200).json(companies);
    }

    company = company.toUpperCase();

    if (!companies.hasOwnProperty(company)) {
      return res.status(404).json({ error: `Company '${company}' not found` });
    }

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(200).json(companies[company]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};