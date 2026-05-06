const axios = require("axios");

export default async (req, res, next) => {
  try {
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const previousdaystockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock/previousdaystockdetails.csv";

    // Sanitize and validate 'company' query parameter
    let company = req.query["company"];
    if (company !== undefined) {
      company = company.trim().toUpperCase();
      if (!/^[A-Z0-9]+$/.test(company)) {
        return res.status(400).json({ error: "Invalid company parameter format." });
      }
    }

    if (company === undefined) {
      const response = await axios.get(previousdaystockdetailsURL);
      if (response.status === 200) {
        const previousdaystockdetails = [];
        const rows = response.data.split("\n");
        const header = rows[0].split(",").map(h => h.trim());
        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          if (!row.trim()) continue; // Skip empty lines
          const cols = row.split(",");
          const result = cols.reduce((result, field, index) => {
            result[header[index]] = field.trim();
            return result;
          }, {});
          previousdaystockdetails.push(result);
        }
        return res.status(200).json(previousdaystockdetails);
      } else {
        return res.status(502).json({ error: "Failed to fetch stock details." });
      }
    } else {
      const companyResponse = await axios.get(companywithidURL);
      if (companyResponse.status === 200) {
        const companywithid = companyResponse.data;
        const code = parseInt(companywithid[company], 10);
        if (isNaN(code)) {
          return res.status(404).json({ error: "Company code not found." });
        }

        const stockResponse = await axios.get(previousdaystockdetailsURL);
        if (stockResponse.status === 200) {
          const rows = stockResponse.data.split("\n");
          const header = rows[0].split(",").map(h => h.trim());
          const codeindex = header.indexOf("Code");
          if (codeindex === -1) {
            return res.status(500).json({ error: "Stock data format invalid." });
          }

          for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row.trim()) continue;
            const cols = row.split(",");
            if (parseInt(cols[codeindex], 10) === code) {
              const result = cols.reduce((result, field, index) => {
                result[header[index]] = field.trim();
                return result;
              }, {});
              return res.status(200).json(result);
            }
          }
          return res.status(404).json({ error: "Stock details for company not found." });
        } else {
          return res.status(502).json({ error: "Failed to fetch stock details." });
        }
      } else {
        return res.status(502).json({ error: "Failed to fetch company data." });
      }
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error." });
  }
};