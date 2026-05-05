const axios = require("axios");

// Helper function to send consistent error responses
function sendError(res, statusCode, code, message) {
  res.status(statusCode).json({
    error: {
      code: code,
      message: message
    }
  });
}

export default async (req, res, next) => {
  try {
    let company = req.query["company"];

    if (!company || typeof company !== 'string' || !company.trim()) {
      // Validate input and send descriptive error
      return sendError(res, 400, "INVALID_COMPANY_PARAM", "The 'company' query parameter is required and must be a non-empty string.");
    }

    company = company.toUpperCase().trim();

    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const stockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock";

    // Fetch company with id data
    const companyResponse = await axios.get(companywithidURL);

    if (companyResponse.status !== 200) {
      return sendError(res, 502, "COMPANY_DATA_UNAVAILABLE", "Unable to retrieve company data.");
    }

    const companywithid = companyResponse.data;
    const codeRaw = companywithid[company];

    if (!codeRaw) {
      return sendError(res, 404, "COMPANY_NOT_FOUND", `Company '${company}' not found.`);
    }

    const code = parseInt(codeRaw, 10);
    if (isNaN(code)) {
      return sendError(res, 500, "INVALID_COMPANY_CODE", "Company code is invalid.");
    }

    // Fetch stock details CSV
    const stockResponse = await axios.get(`${stockdetailsURL}/${code}.csv`);

    if (stockResponse.status !== 200) {
      return sendError(res, 502, "STOCK_DATA_UNAVAILABLE", "Unable to retrieve stock details.");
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

    res.status(200).json(stockdetails);
  } catch (error) {
    console.error(error);
    sendError(res, 500, "INTERNAL_SERVER_ERROR", "An unexpected error occurred.");
  }
};