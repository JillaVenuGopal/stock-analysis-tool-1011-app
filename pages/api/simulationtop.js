const axios = require("axios");

// Utility function to validate 'days' parameter as a positive integer
function isValidDays(value) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0;
}

export default async (req, res, next) => {
  try {
    const days = req.query["days"];

    if (!isValidDays(days)) {
      return res.status(400).json({ error: "Invalid 'days' parameter. It must be a positive integer." });
    }

    const topurl = `https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_${days}.csv`;

    const response = await axios.get(topurl);

    if (response.status === 200) {
      const data = response.data;
      const rows = data.trim().split("\n");
      const header = rows[0].split(",");
      const codeindex = header.indexOf("code");
      const companyindex = header.indexOf("company");
      const actualindex = header.indexOf("actual");
      const predindex = header.indexOf("predicted");
      const minindex = header.indexOf("minimum");
      const maxindex = header.indexOf("maximum");

      let results = [];

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i].split(",");
        if (row.length !== header.length) {
          // Skip malformed rows
          continue;
        }

        let actualVal = parseFloat(row[actualindex]);
        let minVal = parseFloat(row[minindex]);
        let maxVal = parseFloat(row[maxindex]);

        if (isNaN(minVal)) {
          minVal = actualVal;
        }
        if (isNaN(maxVal)) {
          maxVal = actualVal;
        }

        results.push({
          id: i,
          code: row[codeindex],
          company: row[companyindex],
          actual: actualVal.toFixed(6),
          predicted: parseFloat(row[predindex]).toFixed(6),
          minimum: minVal.toFixed(6),
          maximum: maxVal.toFixed(6)
        });
      }

      // Include metadata for accessibility and clarity
      res.status(200).json({
        metadata: {
          days: Number(days),
          totalRecords: results.length,
          description: "Stock analysis data for top companies over specified days"
        },
        data: results
      });
    } else {
      res.status(response.status).json({ error: `Failed to fetch data: HTTP ${response.status}` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error occurred while processing the request." });
  }
};