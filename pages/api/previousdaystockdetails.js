const axios = require("axios");

export default async (req, res, next) => {
  try {
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const previousdaystockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock/previousdaystockdetails.csv";

    // Sanitize and validate input
    let company = req.query["company"];
    if (company !== undefined) {
      company = company.trim().toUpperCase();
      if (!/^[A-Z0-9]+$/.test(company)) {
        return res.status(400).json({
          error: "Invalid company parameter. Only alphanumeric characters are allowed.",
          role: "alert"
        });
      }
    }

    if (company === undefined) {
      const response = await axios.get(previousdaystockdetailsURL, { responseType: 'text' });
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
        return res.status(200).json({
          role: "list",
          "aria-label": "Previous day stock details",
          data: previousdaystockdetails
        });
      } else {
        return res.status(404).json({ error: "Data not found", role: "alert" });
      }
    } else {
      const companyResponse = await axios.get(companywithidURL);
      if (companyResponse.status === 200) {
        const companywithid = companyResponse.data;
        const code = parseInt(companywithid[company]);
        if (isNaN(code)) {
          return res.status(404).json({ error: "Company code not found", role: "alert" });
        }

        const stockResponse = await axios.get(previousdaystockdetailsURL, { responseType: 'text' });
        if (stockResponse.status === 200) {
          let rows = stockResponse.data.split("\n");
          const header = rows[0].split(",");
          const codeindex = header.indexOf("Code");
          let result = null;
          for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row.trim()) continue; // skip empty lines
            const cols = row.split(",");
            if (parseInt(cols[codeindex]) === code) {
              result = cols.reduce((result, field, index) => {
                result[header[index].replace(/(\r\n|\n|\r)/gm, "")] =
                  field.replace(/(\r\n|\n|\r)/gm, "");
                return result;
              }, {});
              break;
            }
          }
          if (result) {
            res.setHeader('Content-Type', 'application/json');
            return res.status(200).json({
              role: "region",
              "aria-label": `Stock details for company ${company}`,
              data: result
            });
          } else {
            return res.status(404).json({ error: "Stock details not found", role: "alert" });
          }
        } else {
          return res.status(404).json({ error: "Stock details data not found", role: "alert" });
        }
      } else {
        return res.status(404).json({ error: "Company data not found", role: "alert" });
      }
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error", role: "alert" });
  }
};