const axios = require("axios");

/**
 * API handler to get suggestion text for a given company code.
 * Validates input, handles errors with meaningful messages and status codes.
 */
export default async (req, res, next) => {
  try {
    let company = req.query["company"];

    // Validate presence and type of company query param
    if (!company || typeof company !== "string") {
      return res.status(400).json({
        error: "Missing or invalid 'company' query parameter. Please provide a valid company code as a string."
      });
    }

    company = company.toUpperCase();

    const suggestURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_180.csv";
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";

    // Fetch company ID mapping
    const companyResponse = await axios.get(companywithidURL);
    if (companyResponse.status !== 200 || !companyResponse.data) {
      return res.status(502).json({ error: "Failed to retrieve company ID data." });
    }

    const code = parseInt(companyResponse.data[company]);
    if (isNaN(code)) {
      return res.status(404).json({ error: `Company code '${company}' not found.` });
    }

    // Fetch suggestion CSV
    const suggestResponse = await axios.get(suggestURL);
    if (suggestResponse.status !== 200 || !suggestResponse.data) {
      return res.status(502).json({ error: "Failed to retrieve suggestion data." });
    }

    let suggestion = "";
    const rows = suggestResponse.data.split("\n");
    const header = rows[0].replace(/\r/g, "").split(",");
    const codeIndex = header.indexOf("code");
    const suggestIndex = header.indexOf("suggest");

    if (codeIndex === -1 || suggestIndex === -1) {
      return res.status(500).json({ error: "Suggestion data format is invalid." });
    }

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].split(",");
      if (parseInt(row[codeIndex]) === code) {
        suggestion = row[suggestIndex].replace(/\r/g, "");
        break;
      }
    }

    if (!suggestion) {
      return res.status(404).json({ error: `No suggestion found for company code '${company}'.` });
    }

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(200).json({ suggest: suggestion });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error." });
  }
};