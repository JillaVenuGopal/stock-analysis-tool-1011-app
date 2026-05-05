const axios = require("axios");

export default async (req, res, next) => {
  try {
    // Validate and sanitize 'days' query parameter
    const daysRaw = req.query["days"];
    const days = typeof daysRaw === 'string' && /^[0-9]+$/.test(daysRaw) ? daysRaw : '7'; // default to 7 days if invalid

    // Correct URL with dynamic days parameter
    const topurl = `https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_${days}.csv`;

    const response = await axios.get(topurl);

    if (response.status === 200) {
      let data = response.data;
      let rows = data.trim().split("\n");
      const header = rows[0].split(",");
      const codeindex = header.indexOf("code");
      const companyindex = header.indexOf("company");
      const actualindex = header.indexOf("actual");
      const predindex = header.indexOf("predicted");
      const minindex = header.indexOf("minimum");
      const maxindex = header.indexOf("maximum");

      let resultArray = [];

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i].split(",");
        if(row.length !== header.length) continue; // skip malformed rows

        let actualVal = parseFloat(row[actualindex]);
        let minVal = parseFloat(row[minindex]);
        let maxVal = parseFloat(row[maxindex]);

        if (isNaN(minVal)) {
          minVal = actualVal;
        }
        if (isNaN(maxVal)) {
          maxVal = actualVal;
        }

        let result = {
          id: i,
          code: row[codeindex],
          company: row[companyindex],
          actual: actualVal.toFixed(6),
          predicted: parseFloat(row[predindex]).toFixed(6),
          minimum: minVal.toFixed(6),
          maximum: maxVal.toFixed(6),
        };

        resultArray.push(result);
      }

      res.setHeader('Content-Type', 'application/json');
      res.status(200).send(resultArray);
    } else {
      res.status(404).json({ error: "Data not found for the specified days parameter." });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error occurred while processing the request." });
  }
};