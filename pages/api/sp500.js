const axios = require("axios");

export default async (req, res, next) => {
  try {
    const sp500URL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sp500.csv";

    const response = await axios.get(sp500URL);

    if (response.status === 200) {
      let sp500details = [];
      const rows = response.data.split("\n");
      const header = rows[0].split(",");

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const cols = row.split(",");
        const result = cols.reduce((result, field, index) => {
          result[header[index].trim()] = field.trim();
          return result;
        }, {});
        sp500details.push(result);
      }

      res.status(200).contentType('application/json').send(sp500details);
    } else {
      res.status(404).contentType('application/json').send({ error: "Data not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).contentType('application/json').send({ error: "Internal server error" });
  }
};