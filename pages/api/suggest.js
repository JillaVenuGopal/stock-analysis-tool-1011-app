const axios = require("axios");

// Middleware to fetch suggestion for a company code
export default async (req, res, next) => {
  try {
    let company = req.query["company"];

    // Validate input: must be a non-empty string of letters/numbers
    if (!company || typeof company !== 'string' || !/^[a-zA-Z0-9]+$/.test(company)) {
      return res.status(400).json({ error: "Invalid company parameter" });
    }

    company = company.toUpperCase();

    const suggestURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_180.csv";
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";

    // Fetch company with id JSON
    const companyResponse = await axios.get(companywithidURL);
    if (companyResponse.status !== 200) {
      return res.status(502).json({ error: "Failed to fetch company data" });
    }

    const code = parseInt(companyResponse.data[company], 10);
    if (isNaN(code)) {
      return res.status(404).json({ error: "Company code not found" });
    }

    // Fetch suggestion CSV
    const suggestResponse = await axios.get(suggestURL);
    if (suggestResponse.status !== 200) {
      return res.status(502).json({ error: "Failed to fetch suggestion data" });
    }

    const rows = suggestResponse.data.split("\n");
    const header = rows[0].replace(/\r/g, "").split(",");
    const codeIndex = header.indexOf("code");
    const suggestIndex = header.indexOf("suggest");

    if (codeIndex === -1 || suggestIndex === -1) {
      return res.status(500).json({ error: "Malformed suggestion data" });
    }

    let suggestion = "";
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].split(",");
      if (parseInt(row[codeIndex], 10) === code) {
        suggestion = row[suggestIndex].replace(/\r/g, "");
        break;
      }
    }

    if (!suggestion) {
      return res.status(404).json({ error: "Suggestion not found for company" });
    }

    res.setHeader('Content-Type', 'application/json');
    return res.status(200).json({ suggest: suggestion });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};