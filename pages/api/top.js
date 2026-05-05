const axios = require("axios");

export default (req, res, next) => {
  try {
    const type = req.query["type"];
    const numRaw = req.query["num"];

    // Validate 'type' parameter - must be a non-empty string and allowed value
    const allowedTypes = ["top", "bottom", "middle"];
    if (!type || typeof type !== "string" || !allowedTypes.includes(type.toLowerCase())) {
      return res.status(400).send({ error: "Invalid or missing 'type' parameter." });
    }

    // Validate 'num' parameter - must be a positive integer
    const num = parseInt(numRaw, 10);
    if (isNaN(num) || num <= 0) {
      return res.status(400).send({ error: "Invalid or missing 'num' parameter. Must be a positive integer." });
    }

    const topurl =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/type_180.csv";

    axios
      .get(topurl.replace("type", type.toLowerCase()))
      .then((s) => {
        if (s.status === 200) {
          let topdetails = [];
          let rows = s.data.split("\n");
          const header = rows[0].split(",");
          const companyindex = header.indexOf("company");

          if (companyindex === -1) {
            return res.status(500).send({ error: "Data format error: 'company' column missing." });
          }

          for (let i = 1; i < Math.min(num + 1, rows.length); i++) {
            const row = rows[i];
            if (!row) continue;
            const cols = row.split(",");
            if (cols.length <= companyindex) continue;
            topdetails.push(cols[companyindex].trim());
          }

          res.send(topdetails);
        } else {
          res.status(404).send({ error: "Data not found." });
        }
      })
      .catch((error) => {
        console.error(error);
        res.status(500).send({ error: "Internal server error." });
      });
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Internal server error." });
  }
};