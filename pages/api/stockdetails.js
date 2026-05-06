const axios = require("axios");

export default async (req, res, next) => {
  try {
    let company = req.query["company"];
    if (!company || typeof company !== 'string' || company.trim() === '') {
      res.status(400).send({
        error: {
          code: 400,
          message: "Missing or invalid 'company' query parameter. Please provide a valid company symbol."
        }
      });
      return;
    }

    company = company.toUpperCase();
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const stockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock";

    const companyResponse = await axios.get(companywithidURL);
    if (companyResponse.status !== 200) {
      res.status(503).send({
        error: {
          code: 503,
          message: "Service unavailable: Unable to retrieve company data. Please try again later."
        }
      });
      return;
    }

    const companywithid = companyResponse.data;
    const code = parseInt(companywithid[company], 10);

    if (isNaN(code)) {
      res.status(404).send({
        error: {
          code: 404,
          message: `Company symbol '${company}' not found.`
        }
      });
      return;
    }

    const stockResponse = await axios.get(`${stockdetailsURL}/${code}.csv`);
    if (stockResponse.status !== 200) {
      res.status(503).send({
        error: {
          code: 503,
          message: "Service unavailable: Unable to retrieve stock details. Please try again later."
        }
      });
      return;
    }

    const stockdetails = [];
    const rows = stockResponse.data.split("\n");
    const header = rows[0].split(",");

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (!row.trim()) continue; // skip empty lines
      const cols = row.split(",");
      const result = cols.reduce((result, field, index) => {
        const key = header[index].replace(/(\r\n|\n|\r)/gm, "").trim();
        const value = field.replace(/(\r\n|\n|\r)/gm, "").trim();
        result[key] = value;
        return result;
      }, {});
      stockdetails.push(result);
    }

    res.status(200).send(stockdetails);
  } catch (error) {
    console.error(error);
    res.status(500).send({
      error: {
        code: 500,
        message: "Internal server error. Please try again later."
      }
    });
  }
};