const axios = require("axios");

/**
 * API handler to fetch and return S&P 500 details in a structured, accessible format.
 * Implements IG ARC API patterns for semantic response and error handling.
 */
export default async (req, res, next) => {
  const sp500URL =
    "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sp500.csv";

  try {
    const response = await axios.get(sp500URL);

    if (response.status === 200 && response.data) {
      const sp500details = [];
      const rows = response.data.split("\n");
      const header = rows[0].split(",").map(h => h.trim());

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row.trim()) continue; // skip empty lines
        const cols = row.split(",").map(c => c.trim());

        // Validate row length matches header length
        if (cols.length !== header.length) continue;

        const result = {};
        for (let j = 0; j < header.length; j++) {
          // Sanitize fields to remove control characters
          result[header[j]] = cols[j].replace(/[\r\n\t]/g, "");
        }
        sp500details.push(result);
      }

      // Return structured JSON with metadata for accessibility
      res.status(200).json({
        meta: {
          description: "List of S&P 500 companies with details",
          count: sp500details.length,
          source: sp500URL
        },
        data: sp500details
      });
    } else {
      res.status(404).json({
        error: {
          code: 404,
          message: "S&P 500 data not found",
          details: "The requested resource could not be found."
        }
      });
    }
  } catch (error) {
    console.error("Error fetching S&P 500 data:", error);
    res.status(500).json({
      error: {
        code: 500,
        message: "Internal server error",
        details: error.message || "An unexpected error occurred."
      }
    });
  }
};