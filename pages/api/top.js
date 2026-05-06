const axios = require("axios");

/**
 * API handler to fetch top companies based on type and number.
 * Validates inputs and returns structured JSON response.
 */
export default async (req, res, next) => {
  try {
    const type = req.query["type"];
    const num = parseInt(req.query["num"]);

    // Validate 'type' parameter - allow only expected values (example: 'tech', 'finance', 'health')
    const allowedTypes = ["tech", "finance", "health"];
    if (!type || !allowedTypes.includes(type)) {
      return res.status(400).json({
        error: "Invalid 'type' parameter. Allowed values are: tech, finance, health."
      });
    }

    // Validate 'num' parameter - must be a positive integer between 1 and 100
    if (isNaN(num) || num < 1 || num > 100) {
      return res.status(400).json({
        error: "Invalid 'num' parameter. Must be an integer between 1 and 100."
      });
    }

    const topurl =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/type_180.csv";

    const response = await axios.get(topurl.replace("type", type));

    if (response.status === 200) {
      const data = response.data;
      const rows = data.split("\n");
      const header = rows[0].split(",");
      const companyIndex = header.indexOf("company");

      if (companyIndex === -1) {
        return res.status(500).json({ error: "Data format error: 'company' column missing." });
      }

      const topDetails = [];
      for (let i = 1; i <= num && i < rows.length; i++) {
        const row = rows[i];
        if (!row) continue;
        const cols = row.split(",");
        const companyName = cols[companyIndex]?.trim();
        if (companyName) {
          topDetails.push({ company: companyName });
        }
      }

      // Return structured JSON with metadata
      return res.status(200).json({
        type: type,
        count: topDetails.length,
        companies: topDetails
      });
    } else {
      return res.status(404).json({ error: "Data not found for the specified type." });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error." });
  }
};