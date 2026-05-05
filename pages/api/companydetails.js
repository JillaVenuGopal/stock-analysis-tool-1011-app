const axios = require("axios");

export default async (req, res, next) => {
  try {
    let company = req.query["company"];
    const companydetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companies.json";

    // Validate input - company must be a string if provided
    if (company !== undefined && typeof company !== 'string') {
      res.status(400).json({ error: "Invalid 'company' query parameter. Must be a string." });
      return;
    }

    const response = await axios.get(companydetailsURL);

    if (response.status === 200) {
      const companies = response.data;

      res.setHeader('Content-Type', 'application/json');

      if (company === undefined) {
        res.status(200).json(companies);
      } else {
        company = company.toUpperCase();
        if (companies.hasOwnProperty(company)) {
          res.status(200).json(companies[company]);
        } else {
          res.status(404).json({ error: `Company '${company}' not found.` });
        }
      }
    } else {
      res.status(502).json({ error: "Failed to retrieve company data." });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error." });
  }
};