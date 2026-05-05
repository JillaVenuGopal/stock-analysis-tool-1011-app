const axios = require("axios");

export default async (req, res, next) => {
  try {
    const sp500URL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sp500.csv";

    const response = await axios.get(sp500URL);

    if (response.status === 200 && response.data) {
      let sp500details = [];
      let rows = response.data.trim().split("\n");

      if (rows.length < 2) {
        // No data rows
        res.status(204).send(); // No Content
        return;
      }

      const header = rows[0].split(",").map(h => h.trim());

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row.trim()) continue; // skip empty rows

        const cols = row.split(",").map(c => c.trim());

        if (cols.length !== header.length) {
          // Malformed row
          continue;
        }

        const result = {};
        for (let j = 0; j < header.length; j++) {
          result[header[j]] = cols[j];
        }

        sp500details.push(result);
      }

      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.status(200).json(sp500details);
    } else {
      res.status(404).json({
        error: {
          code: "DATA_NOT_FOUND",
          message: "SP500 data could not be retrieved."
        }
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: {
        code: "SERVER_ERROR",
        message: "An unexpected error occurred while processing your request."
      }
    });
  }
};