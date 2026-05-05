const axios = require("axios");

export default async (req, res, next) => {
  try {
    const days = req.query["days"];

    // Validate 'days' parameter: must be a positive integer
    const daysInt = parseInt(days, 10);
    if (isNaN(daysInt) || daysInt <= 0) {
      return res.status(400).send({ error: "Invalid 'days' parameter. Must be a positive integer." });
    }

    // Construct URL correctly by injecting validated days
    const topurl = `https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_${daysInt}_days.csv`;

    const s = await axios.get(topurl);
    if (s.status === 200) {
      let response = [];
      let rows = s.data.split("\n");
      const header = rows[0].split(",");
      const codeindex = header.indexOf("code");
      const companyindex = header.indexOf("company");
      const actualindex = header.indexOf("actual");
      const predindex = header.indexOf("predicted");
      const minindex = header.indexOf("minimum");
      const maxindex = header.indexOf("maximum");

      for (let i = 1; i < rows.length - 1; i++) {
        const row = rows[i].split(",");
        let result = {
          id: i,
          code: row[codeindex],
          company: row[companyindex],
          actual: parseFloat(row[actualindex]).toFixed(6),
          predicted: parseFloat(row[predindex]).toFixed(6),
          minimum: parseFloat(row[minindex]).toFixed(6),
          maximum: parseFloat(row[maxindex]).toFixed(6),
        };

        if (isNaN(parseFloat(result["minimum"]))) {
          result["minimum"] = result["actual"];
        }
        if (isNaN(parseFloat(result["maximum"]))) {
          result["maximum"] = result["actual"];
        }

        response.push(result);
      }

      res.status(200).send(response);
    } else {
      res.status(s.status).send({ error: `Failed to fetch data: HTTP ${s.status}` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Internal server error" });
  }
};