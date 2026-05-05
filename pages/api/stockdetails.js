const axios = require("axios");

/**
 * API handler to fetch stock details for a given company symbol.
 * Returns JSON with stock data or descriptive error messages.
 *
 * @param {object} req - HTTP request object
 * @param {object} res - HTTP response object
 * @param {function} next - Next middleware function
 */
export default async (req, res, next) => {
  try {
    let company = req.query["company"];

    // Validate input: company must be a non-empty string matching expected pattern
    if (!company || typeof company !== 'string' || !/^[a-zA-Z0-9]+$/.test(company)) {
      return res.status(400).json({
        error: {
          code: "INVALID_PARAMETER",
          message: "The 'company' query parameter is required and must be alphanumeric."
        }
      });
    }

    company = company.toUpperCase();

    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const stockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock";

    // Fetch company ID mapping
    const companyResponse = await axios.get(companywithidURL);
    if (companyResponse.status !== 200) {
      return res.status(503).json({
        error: {
          code: "SERVICE_UNAVAILABLE",
          message: "Unable to retrieve company data at this time. Please try again later."
        }
      });
    }

    const companywithid = companyResponse.data;
    const code = companywithid[company];

    if (!code) {
      return res.status(404).json({
        error: {
          code: "COMPANY_NOT_FOUND",
          message: `Company symbol '${company}' not found.`
        }
      });
    }

    // Fetch stock details CSV
    const stockResponse = await axios.get(`${stockdetailsURL}/${code}.csv`);
    if (stockResponse.status !== 200) {
      return res.status(503).json({
        error: {
          code: "SERVICE_UNAVAILABLE",
          message: "Unable to retrieve stock details at this time. Please try again later."
        }
      });
    }

    const rows = stockResponse.data.split("\n");
    const header = rows[0].split(",").map(h => h.trim());
    const stockdetails = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].trim();
      if (!row) continue; // skip empty lines
      const cols = row.split(",").map(c => c.trim());
      const result = {};
      for (let j = 0; j < header.length; j++) {
        result[header[j]] = cols[j] || "";
      }
      stockdetails.push(result);
    }

    // Return structured JSON data
    return res.status(200).json({
      company: company,
      stockDetails: stockdetails
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred. Please try again later."
      }
    });
  }
};