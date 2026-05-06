const axios = require("axios");

export default async (req, res, next) => {
  try {
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const previousdaystockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock/previousdaystockdetails.csv";
    let company = req.query["company"];

    // Helper function to parse CSV data into JSON
    const parseCSV = (csvData) => {
      let resultArray = [];
      let rows = csvData.split("\n");
      const header = rows[0].split(",");
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row.trim()) continue; // skip empty lines
        const cols = row.split(",");
        let result = cols.reduce((result, field, index) => {
          result[header[index].replace(/(\r\n|\n|\r)/gm, "")] =
            field.replace(/(\r\n|\n|\r)/gm, "");
          return result;
        }, {});
        resultArray.push(result);
      }
      return resultArray;
    };

    if (company === undefined) {
      const response = await axios.get(previousdaystockdetailsURL);
      if (response.status === 200) {
        const previousdaystockdetails = parseCSV(response.data);
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.status(200).send(previousdaystockdetails);
      } else {
        res.status(404).json({ error: "Previous day stock details not found." });
      }
    } else {
      company = company.toUpperCase();
      const companyResponse = await axios.get(companywithidURL);
      if (companyResponse.status === 200) {
        const companywithid = companyResponse.data;
        const code = parseInt(companywithid[company]);
        if (isNaN(code)) {
          res.status(404).json({ error: `Company code for '${company}' not found.` });
          return;
        }

        const stockResponse = await axios.get(previousdaystockdetailsURL);
        if (stockResponse.status === 200) {
          const rows = stockResponse.data.split("\n");
          const header = rows[0].split(",");
          const codeindex = header.indexOf("Code");
          let found = false;
          for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row.trim()) continue; // skip empty lines
            const cols = row.split(",");
            if (parseInt(cols[codeindex]) === code) {
              let result = cols.reduce((result, field, index) => {
                result[header[index].replace(/(\r\n|\n|\r)/gm, "")] =
                  field.replace(/(\r\n|\n|\r)/gm, "");
                return result;
              }, {});
              res.setHeader("Content-Type", "application/json; charset=utf-8");
              res.status(200).send(result);
              found = true;
              break;
            }
          }
          if (!found) {
            res.status(404).json({ error: `Stock details for company code '${code}' not found.` });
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