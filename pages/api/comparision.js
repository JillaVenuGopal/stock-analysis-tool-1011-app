import axios from "axios";

export default async (req, res, next) => {
  try {
    const query = req.query;
    // Validate and sanitize input parameters
    const daysParam = query["days"];
    const rateParam = query["rate"];
    let company = query["company"];

    if (!daysParam || !rateParam || !company) {
      return res.status(400).json({
        error: "Missing required query parameters: days, rate, company",
        code: "MISSING_PARAMETERS"
      });
    }

    const days = parseInt(daysParam, 10);
    const rate = parseFloat(rateParam) / 100;

    if (isNaN(days) || days <= 0) {
      return res.status(400).json({
        error: "Invalid 'days' parameter. Must be a positive integer.",
        code: "INVALID_DAYS"
      });
    }

    if (isNaN(rate) || rate < 0) {
      return res.status(400).json({
        error: "Invalid 'rate' parameter. Must be a non-negative number.",
        code: "INVALID_RATE"
      });
    }

    company = company.toUpperCase();

    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const grstockdetailsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/GRStock";

    // Fetch company ID
    const companyResponse = await axios.get(companywithidURL);
    if (companyResponse.status !== 200) {
      return res.status(502).json({ error: "Failed to fetch company data", code: "FETCH_COMPANY_FAILED" });
    }

    const companywithid = companyResponse.data;
    const code = parseInt(companywithid[company], 10);

    if (!code || isNaN(code)) {
      return res.status(404).json({ error: `Company code not found for ${company}`, code: "COMPANY_NOT_FOUND" });
    }

    // Fetch stock details CSV
    const stockResponse = await axios.get(`${grstockdetailsURL}/gr${code}.csv`);
    if (stockResponse.status !== 200) {
      return res.status(502).json({ error: "Failed to fetch stock data", code: "FETCH_STOCK_FAILED" });
    }

    const rows = stockResponse.data.split("\n");
    if (rows.length < 2) {
      return res.status(204).json({ error: "No stock data available", code: "NO_STOCK_DATA" });
    }

    const header = rows[0].split(",");
    const cpgr = header.indexOf("Close Price GR");
    if (cpgr === -1) {
      return res.status(500).json({ error: "Invalid stock data format", code: "INVALID_DATA_FORMAT" });
    }

    const availdays = Math.min(rows.length - 1, days);
    let posnums = 0;
    let negnums = 0;

    for (let i = 1; i <= availdays; i++) {
      const cols = rows[i].split(",");
      const value = parseFloat(cols[cpgr]);
      if (isNaN(value)) continue;
      if (value > rate) {
        posnums++;
      }
      if (value < -rate) {
        negnums++;
      }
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
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
};