const axios = require("axios");

export default async (req, res, next) => {
  try {
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const previousdaystockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock/previousdaystockdetails.csv";

    // Set JSON content type for all responses
    res.setHeader('Content-Type', 'application/json');

    let company = req.query["company"];

    // Helper function to parse CSV data safely
    function parseCSV(data) {
      const rows = data.trim().split(/\r?\n/);
      if (rows.length === 0) return [];
      const header = rows[0].split(",").map(h => h.trim());
      const result = [];
      for (let i = 1; i < rows.length; i++) {
        const cols = rows[i].split(",").map(c => c.trim());
        if (cols.length !== header.length) continue; // skip malformed rows
        const obj = {};
        for (let j = 0; j < header.length; j++) {
          obj[header[j]] = cols[j];
        }
        result.push(obj);
      }
      return result;
    }

    if (company === undefined) {
      const response = await axios.get(previousdaystockdetailsURL);
      if (response.status === 200) {
        const previousdaystockdetails = parseCSV(response.data);
        res.status(200).json(previousdaystockdetails);
      } else {
        res.status(404).json({ error: "Previous day stock details not found." });
      }
    } else {
      company = company.toUpperCase();
      const companyResponse = await axios.get(companywithidURL);
      if (companyResponse.status === 200) {
        const companywithid = companyResponse.data;
        const code = parseInt(companywithid[company], 10);
        if (isNaN(code)) {
          res.status(400).json({ error: `Invalid company code for '${company}'.` });
          return;
        }
        const stockResponse = await axios.get(previousdaystockdetailsURL);
        if (stockResponse.status === 200) {
          const rows = stockResponse.data.trim().split(/\r?\n/);
          const header = rows[0].split(",").map(h => h.trim());
          const codeIndex = header.indexOf("Code");
          if (codeIndex === -1) {
            res.status(500).json({ error: "Stock data missing 'Code' column." });
            return;
          }
          let found = false;
          for (let i = 1; i < rows.length; i++) {
            const cols = rows[i].split(",").map(c => c.trim());
            if (cols.length !== header.length) continue; // skip malformed rows
            if (parseInt(cols[codeIndex], 10) === code) {
              const result = {};
              for (let j = 0; j < header.length; j++) {
                result[header[j]] = cols[j];
              }
              res.status(200).json(result);
              found = true;
              break;
            }
          }
          if (!found) {
            res.status(404).json({ error: `Stock details not found for company code ${code}.` });
          }
        } else {
          res.status(404).json({ error: "Previous day stock details not found." });
        }
      } else {
        res.status(404).json({ error: "Company data not found." });
      }
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error." });
  }
};