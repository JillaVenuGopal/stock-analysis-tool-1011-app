import axios from 'axios';

export default async (req, res) => {
  try {
    const query = req.query;

    // Validate and sanitize 'days' parameter
    const daysRaw = query.days;
    if (!daysRaw || isNaN(daysRaw)) {
      return res.status(400).json({ error: "Invalid or missing 'days' parameter" });
    }
    const days = Math.max(1, parseInt(daysRaw));

    // Validate and sanitize 'rate' parameter
    const rateRaw = query.rate;
    if (!rateRaw || isNaN(rateRaw)) {
      return res.status(400).json({ error: "Invalid or missing 'rate' parameter" });
    }
    const rate = parseFloat(rateRaw) / 100;

    // Validate and sanitize 'company' parameter
    let company = query.company;
    if (!company || typeof company !== 'string') {
      return res.status(400).json({ error: "Invalid or missing 'company' parameter" });
    }
    company = company.toUpperCase();

    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';
    const grstockdetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/GRStock';

    // Fetch company with id mapping
    const companywithidResponse = await axios.get(companywithidURL);
    if (companywithidResponse.status !== 200) {
      return res.status(502).json({ error: 'Failed to fetch company data' });
    }

    const companywithid = companywithidResponse.data;
    const codeRaw = companywithid[company];
    if (!codeRaw || isNaN(codeRaw)) {
      return res.status(404).json({ error: `Company code not found for '${company}'` });
    }
    const code = parseInt(codeRaw);

    // Fetch stock details CSV
    const stockResponse = await axios.get(`${grstockdetailsURL}/gr${code}.csv`);
    if (stockResponse.status !== 200) {
      return res.status(502).json({ error: 'Failed to fetch stock details' });
    }

    const csvData = stockResponse.data;
    const rows = csvData.split('\n');
    if (rows.length < 2) {
      return res.status(204).json({ error: 'No stock data available' });
    }

    const header = rows[0].split(',');
    const cpgrIndex = header.indexOf('Close Price GR');
    if (cpgrIndex === -1) {
      return res.status(500).json({ error: "CSV header missing 'Close Price GR' column" });
    }

    const availdays = Math.min(rows.length - 1, days);
    let posnums = 0;
    let negnums = 0;

    for (let i = 1; i <= availdays; i++) {
      const cols = rows[i].split(',');
      const valRaw = cols[cpgrIndex];
      const val = parseFloat(valRaw);
      if (isNaN(val)) {
        continue; // skip invalid data
      }
      if (val > rate) {
        posnums++;
      } else if (val < -rate) {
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

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};