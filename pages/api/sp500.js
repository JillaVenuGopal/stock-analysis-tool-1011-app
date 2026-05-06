const axios = require("axios");

export default async (req, res, next) => {
  try {
    const sp500URL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sp500.csv";
    const response = await axios.get(sp500URL);

    if (response.status === 200) {
      const sp500details = [];
      const rows = response.data.split("\n");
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
        sp500details.push(result);
      }

      // Set Content-Type header explicitly
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.status(200).send({
        meta: {
          count: sp500details.length,
          description: "S&P 500 companies data",
          source: sp500URL
        },
        data: sp500details
      });
    } else {
      res.status(404).json({
        error: {
          code: 404,
          message: "Data not found",
          details: "The requested S&P 500 data could not be retrieved."
        }
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: {
        code: 500,
        message: "Internal server error",
        details: error.message || "An unexpected error occurred."
      }
    });
  }
};