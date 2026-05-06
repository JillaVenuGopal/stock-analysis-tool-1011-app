import axios from "axios";

export default async (req, res, next) => {
  try {
    const query = req.query;

    // Validate and sanitize inputs
    const days = Number.parseInt(query["days"]);
    if (Number.isNaN(days) || days <= 0) {
      return res.status(400).json({ error: "Invalid 'days' parameter. Must be a positive integer." });
    }

    const rateRaw = Number.parseFloat(query["rate"]);
    if (Number.isNaN(rateRaw) || rateRaw < 0) {
      return res.status(400).json({ error: "Invalid 'rate' parameter. Must be a non-negative number." });
    }
    const rate = rateRaw / 100;

    let company = query["company"];
    if (!company || typeof company !== "string" || !company.trim()) {
      return res.status(400).json({ error: "Invalid 'company' parameter. Must be a non-empty string." });
    }
    company = company.trim().toUpperCase();

    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const grstockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/GRStock";

    // Fetch company ID
    const companyResponse = await axios.get(companywithidURL);
    if (companyResponse.status !== 200) {
      return res.status(502).json({ error: "Failed to fetch company data." });
    }

    const companywithid = companyResponse.data;
    const code = Number.parseInt(companywithid[company]);
    if (Number.isNaN(code)) {
      return res.status(404).json({ error: `Company code not found for '${company}'.` });
    }

    // Fetch stock details CSV
    const stockResponse = await axios.get(`${grstockdetailsURL}/gr${code}.csv`);
    if (stockResponse.status !== 200) {
      return res.status(502).json({ error: "Failed to fetch stock details." });
    }

    const rows = stockResponse.data.split("\n");
    if (rows.length < 2) {
      return res.status(204).json({ message: "No stock data available." });
    }

    const header = rows[0].split(",");
    const cpgrIndex = header.indexOf("Close Price GR");
    if (cpgrIndex === -1) {
      return res.status(500).json({ error: "Stock data missing 'Close Price GR' column." });
    }

    const availdays = Math.min(rows.length - 1, days);
    let posnums = 0;
    let negnums = 0;

    for (let i = 1; i <= availdays; i++) {
      const cols = rows[i].split(",");
      const val = Number.parseFloat(cols[cpgrIndex]);
      if (Number.isNaN(val)) continue;
      if (val > rate) posnums++;
      if (val < -rate) negnums++;
    }

    const response = {
      company: company,
      numberOfPositiveDays: posnums,
      percentOfPositiveDays: ((posnums / availdays) * 100).toFixed(3),
      numberOfNegativeDays: negnums,
      percentOfNegativeDays: ((negnums / availdays) * 100).toFixed(3),
      totalNumberOfDays: availdays,
      rate: rate * 100
    };

    res.setHeader("Content-Type", "application/json");
    res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error." });
  }
};