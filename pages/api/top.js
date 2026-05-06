const axios = require("axios");

// Utility function to sanitize and validate 'type' parameter
const sanitizeType = (type) => {
  const allowedTypes = ["tech", "finance", "health", "energy"];
  if (allowedTypes.includes(type)) return type;
  return null;
};

// Utility function to validate 'num' parameter
const sanitizeNum = (num) => {
  const parsed = parseInt(num, 10);
  if (isNaN(parsed) || parsed < 1 || parsed > 100) return null; // limit to 100 max
  return parsed;
};

export default (req, res, next) => {
  try {
    const rawType = req.query["type"];
    const rawNum = req.query["num"];

    const type = sanitizeType(rawType);
    const num = sanitizeNum(rawNum);

    if (!type || !num) {
      // Return accessible error response with ARIA live region hint
      return res.status(400).json({
        error: "Invalid query parameters. 'type' must be one of [tech, finance, health, energy] and 'num' must be an integer between 1 and 100.",
        "aria-live": "assertive"
      });
    }

    const topurl =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/type_180.csv";

    axios
      .get(topurl.replace("type", type))
      .then((s) => {
        if (s.status === 200) {
          let topdetails = [];
          let rows = s.data.split("\n");
          const header = rows[0].split(",");
          const companyindex = header.indexOf("company");

          for (let i = 1; i < Math.min(num + 1, rows.length); i++) {
            const row = rows[i];
            if (!row) continue;
            const cols = row.split(",");
            if (cols.length <= companyindex) continue;
            topdetails.push(cols[companyindex].trim());
          }

          // Return structured JSON with semantic keys
          return res.status(200).json({
            companies: topdetails,
            count: topdetails.length,
            "aria-live": "polite"
          });
        } else {
          return res.status(404).json({
            error: "Data not found.",
            "aria-live": "assertive"
          });
        }
      })
      .catch((error) => {
        console.error("Data fetch error:", error);
        return res.status(500).json({
          error: "Internal server error.",
          "aria-live": "assertive"
        });
      });
  } catch (error) {
    console.error("Unexpected error:", error);
    return res.status(500).json({
      error: "Unexpected server error.",
      "aria-live": "assertive"
    });
  }
};