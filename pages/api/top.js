const axios = require("axios");

/**
 * API endpoint to fetch top company names based on type and number parameters.
 * Returns JSON with semantic structure and accessible error messages.
 */
export default async (req, res, next) => {
  try {
    const type = req.query["type"];
    const num = parseInt(req.query["num"]);

    if (!type || !num || isNaN(num) || num <= 0) {
      return res.status(400).json({
        error: {
          code: "invalid_parameters",
          message: "Invalid or missing query parameters. 'type' must be a string and 'num' must be a positive integer."
        }
      });
    }

    const topurl =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/type_180.csv";

    const response = await axios.get(topurl.replace("type", encodeURIComponent(type)));

    if (response.status === 200) {
      const data = response.data;
      const rows = data.split("\n");
      const header = rows[0].split(",");
      const companyIndex = header.indexOf("company");

      if (companyIndex === -1) {
        return res.status(500).json({
          error: {
            code: "data_format_error",
            message: "CSV data does not contain 'company' column."
          }
        });
      }

      const topDetails = [];
      for (let i = 1; i <= num && i < rows.length; i++) {
        const cols = rows[i].split(",");
        const companyName = cols[companyIndex]?.trim();
        if (companyName) {
          topDetails.push(companyName);
        }
      }

      // Return structured JSON with semantic keys
      return res.status(200).json({
        type: type,
        count: topDetails.length,
        companies: topDetails
      });
    } else {
      return res.status(404).json({
        error: {
          code: "not_found",
          message: `Data not found for type '${type}'.`
        }
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: {
        code: "server_error",
        message: "An unexpected error occurred while processing your request."
      }
    });
  }
};