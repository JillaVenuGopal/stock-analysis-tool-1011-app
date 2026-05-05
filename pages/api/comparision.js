const axios = require('axios');

export default async (req, res, next) => {
  try {
    const query = req.query;

    // Validate and sanitize 'days' parameter
    const daysRaw = query['days'];
    if (!daysRaw || isNaN(daysRaw)) {
      return res.status(400).json({ error: "Invalid or missing 'days' parameter. Must be a positive integer." });
    }
    const days = parseInt(daysRaw, 10);
    if (days <= 0) {
      return res.status(400).json({ error: "'days' parameter must be greater than zero." });
    }

    // Validate and sanitize 'rate' parameter
    const rateRaw = query['rate'];
    if (!rateRaw || isNaN(rateRaw)) {
      return res.status(400).json({ error: "Invalid or missing 'rate' parameter. Must be a number." });
    }
    const rate = parseFloat(rateRaw) / 100;

    // Validate and sanitize 'company' parameter
    let company = query['company'];
    if (!company || typeof company !== 'string') {
      return res.status(400).json({ error: "Invalid or missing 'company' parameter. Must be a string." });
    }
    company = company.trim().toUpperCase();

    const companyWithIdURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';
    const grStockDetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/GRStock';

    // Fetch company ID
    const companyWithIdResponse = await axios.get(companyWithIdURL);
    if (companyWithIdResponse.status !== 200) {
      return res.status(500).json({ error: 'Failed to retrieve company data.' });
    }

    const companyWithId = companyWithIdResponse.data;
    const codeRaw = companyWithId[company];
    if (!codeRaw) {
      return res.status(404).json({ error: `Company code not found for '${company}'.` });
    }

    const code = parseInt(codeRaw, 10);
    if (isNaN(code)) {
      return res.status(500).json({ error: 'Invalid company code data.' });
    }

    // Fetch stock details CSV
    const stockDetailsResponse = await axios.get(`${grStockDetailsURL}/gr${code}.csv`);
    if (stockDetailsResponse.status !== 200) {
      return res.status(404).json({ error: 'Stock details not found.' });
    }

    const csvData = stockDetailsResponse.data;
    const rows = csvData.split('\n');
    if (rows.length < 2) {
      return res.status(500).json({ error: 'Stock details CSV is empty or malformed.' });
    }

    const header = rows[0].split(',');
    const cpgrIndex = header.indexOf('Close Price GR');
    if (cpgrIndex === -1) {
      return res.status(500).json({ error: "CSV header missing 'Close Price GR' column." });
    }

    const availableDays = Math.min(rows.length - 1, days);
    let positiveDaysCount = 0;
    let negativeDaysCount = 0;

    for (let i = 1; i <= availableDays; i++) {
      const cols = rows[i].split(',');
      const cpgrValueRaw = cols[cpgrIndex];
      const cpgrValue = parseFloat(cpgrValueRaw);
      if (isNaN(cpgrValue)) {
        continue; // skip invalid data rows
      }
      if (cpgrValue > rate) {
        positiveDaysCount++;
      } else if (cpgrValue < -rate) {
        negativeDaysCount++;
      }
    }

    const response = {
      company: company,
      number_of_positive_days: positiveDaysCount,
      percent_of_positive_days: ((positiveDaysCount / availableDays) * 100).toFixed(3),
      number_of_negative_days: negativeDaysCount,
      percent_of_negative_days: ((negativeDaysCount / availableDays) * 100).toFixed(3),
      total_number_of_days: availableDays,
      rate_percentage: rate * 100
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};