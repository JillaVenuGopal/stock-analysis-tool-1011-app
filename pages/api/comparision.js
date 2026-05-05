const axios = require('axios');

export default async (req, res, next) => {
  try {
    const query = req.query;
    // Validate and sanitize 'days'
    const daysRaw = query['days'];
    const days = Number.isInteger(Number(daysRaw)) && Number(daysRaw) > 0 ? Number(daysRaw) : null;

    // Validate and sanitize 'rate'
    const rateRaw = query['rate'];
    const ratePercent = parseFloat(rateRaw);
    const rate = !isNaN(ratePercent) && ratePercent >= 0 ? ratePercent / 100 : null;

    // Validate and sanitize 'company'
    let company = query['company'];
    if (typeof company !== 'string' || company.trim() === '') {
      res.status(400).json({
        error: 'Invalid or missing "company" parameter',
        ariaLive: 'assertive',
        role: 'alert'
      });
      return;
    }
    company = company.trim().toUpperCase();

    if (days === null) {
      res.status(400).json({
        error: 'Invalid or missing "days" parameter',
        ariaLive: 'assertive',
        role: 'alert'
      });
      return;
    }

    if (rate === null) {
      res.status(400).json({
        error: 'Invalid or missing "rate" parameter',
        ariaLive: 'assertive',
        role: 'alert'
      });
      return;
    }

    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';
    const grstockdetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/GRStock';

    // Fetch company ID
    const companywithidResponse = await axios.get(companywithidURL);
    if (companywithidResponse.status !== 200) {
      res.status(500).json({
        error: 'Failed to fetch company data',
        ariaLive: 'assertive',
        role: 'alert'
      });
      return;
    }

    const companywithid = companywithidResponse.data;
    const code = parseInt(companywithid[company], 10);
    if (isNaN(code)) {
      res.status(404).json({
        error: `Company code not found for "${company}"`,
        ariaLive: 'assertive',
        role: 'alert'
      });
      return;
    }

    // Fetch stock details CSV
    const stockResponse = await axios.get(`${grstockdetailsURL}/gr${code}.csv`);
    if (stockResponse.status !== 200) {
      res.status(500).json({
        error: 'Failed to fetch stock details',
        ariaLive: 'assertive',
        role: 'alert'
      });
      return;
    }

    const csvData = stockResponse.data;
    const rows = csvData.split('\n');
    if (rows.length < 2) {
      res.status(204).json({
        message: 'No stock data available',
        ariaLive: 'polite'
      });
      return;
    }

    const header = rows[0].split(',');
    const cpgrIndex = header.indexOf('Close Price GR');
    if (cpgrIndex === -1) {
      res.status(500).json({
        error: 'CSV header missing "Close Price GR" column',
        ariaLive: 'assertive',
        role: 'alert'
      });
      return;
    }

    const availdays = Math.min(rows.length - 1, days);
    let posnums = 0;
    let negnums = 0;

    for (let i = 1; i <= availdays; i++) {
      const cols = rows[i].split(',');
      const value = parseFloat(cols[cpgrIndex]);
      if (!isNaN(value)) {
        if (value > rate) {
          posnums++;
        } else if (value < -rate) {
          negnums++;
        }
      }
    }

    const response = {
      company: company,
      numberOfPositiveDays: posnums,
      percentOfPositiveDays: ((posnums / days) * 100).toFixed(3),
      numberOfNegativeDays: negnums,
      percentOfNegativeDays: ((negnums / days) * 100).toFixed(3),
      totalNumberOfDays: days,
      rate: rate * 100,
      // Accessibility metadata for assistive technologies
      ariaLive: 'polite',
      role: 'region',
      'aria-label': `Stock analysis results for company ${company}`
    };

    res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Internal server error',
      ariaLive: 'assertive',
      role: 'alert'
    });
  }
};