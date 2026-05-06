const axios = require("axios");

export default async (req, res, next) => {
  try {
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const previousdaystockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock/previousdaystockdetails.csv";

    // Validate and sanitize input
    let company = req.query["company"];
    if (company !== undefined) {
      company = String(company).trim().toUpperCase();
      if (!company.match(/^[A-Z0-9]+$/)) {
        return res.status(400).json({ error: "Invalid company parameter" });
      }
    }

    if (company === undefined) {
      const response = await axios.get(previousdaystockdetailsURL);
      if (response.status === 200) {
        let previousdaystockdetails = [];
        let rows = response.data.split("\n");
        const header = rows[0].split(",");
        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          if (!row.trim()) continue; // skip empty lines
          const cols = row.split(",");
          const result = cols.reduce((result, field, index) => {
            result[header[index].replace(/(\r\n|\n|\r)/gm, "")] =
              field.replace(/(\r\n|\n|\r)/gm, "");
            return result;
          }, {});
          previousdaystockdetails.push(result);
        }
        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(previousdaystockdetails);
      } else {
        res.status(404).json({ error: "Data not found" });
      }
    } else {
      const companyResponse = await axios.get(companywithidURL);
      if (companyResponse.status === 200) {
        const companywithid = companyResponse.data;
        const code = parseInt(companywithid[company]);
        if (isNaN(code)) {
          return res.status(404).json({ error: "Company code not found" });
        }
        const stockResponse = await axios.get(previousdaystockdetailsURL);
        if (stockResponse.status === 200) {
          let rows = stockResponse.data.split("\n");
          const header = rows[0].split(",");
          const codeindex = header.indexOf("Code");
          let found = false;
          for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row.trim()) continue; // skip empty lines
            const cols = row.split(",");
            if (parseInt(cols[codeindex]) === code) {
              const result = cols.reduce((result, field, index) => {
                result[header[index].replace(/(\r\n|\n|\r)/gm, "")] =
                  field.replace(/(\r\n|\n|\r)/gm, "");
                return result;
              }, {});
              res.setHeader('Content-Type', 'application/json');
              res.status(200).json(result);
              found = true;
              break;
            }
          }
          if (!found) {
            res.status(404).json({ error: "Stock details not found for company" });
          }
        } else {
          res.status(404).json({ error: "Stock details data not found" });
        }
      } else {
        res.status(404).json({ error: "Company data not found" });
      }
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};