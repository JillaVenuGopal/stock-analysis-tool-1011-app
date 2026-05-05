const axios = require('axios');

// Middleware to handle company suggestion API with accessibility best practices
export default async (req, res, next) => {
  try {
    let company = req.query['company'];

    // Validate input: must be a non-empty string with only letters/numbers
    if (!company || typeof company !== 'string' || !/^[a-zA-Z0-9]+$/.test(company)) {
      return res.status(400).json({
        error: 'Invalid company parameter. Please provide a valid alphanumeric company code.'
      });
    }

    company = company.toUpperCase();

    const suggestURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_180.csv';
    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';

    // Fetch company ID mapping
    const companyRes = await axios.get(companywithidURL);
    if (companyRes.status !== 200 || !companyRes.data) {
      return res.status(503).json({ error: 'Service unavailable. Unable to fetch company data.' });
    }

    const code = parseInt(companyRes.data[company], 10);
    if (isNaN(code)) {
      return res.status(404).json({ error: `Company code '${company}' not found.` });
    }

    // Fetch suggestion CSV
    const suggestRes = await axios.get(suggestURL);
    if (suggestRes.status !== 200 || !suggestRes.data) {
      return res.status(503).json({ error: 'Service unavailable. Unable to fetch suggestion data.' });
    }

    const rows = suggestRes.data.split('\n');
    const header = rows[0].replace(/\r/g, '').split(',');
    const codeIndex = header.indexOf('code');
    const suggestIndex = header.indexOf('suggest');

    if (codeIndex === -1 || suggestIndex === -1) {
      return res.status(500).json({ error: 'Data format error in suggestion CSV.' });
    }

    let suggestion = '';
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].split(',');
      if (parseInt(row[codeIndex], 10) === code) {
        suggestion = row[suggestIndex].replace(/\r/g, '');
        break;
      }
    }

    if (!suggestion) {
      return res.status(404).json({ error: `No suggestion found for company code '${company}'.` });
    }

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json({ suggest: suggestion });
  } catch (error) {
    console.error('API error:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
};