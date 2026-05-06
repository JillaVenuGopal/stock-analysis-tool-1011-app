const axios = require('axios');

// Middleware to handle suggestion requests with improved accessibility and ARC compliance
export default async (req, res, next) => {
  try {
    let company = req.query['company'];

    // Validate presence and type of company query parameter
    if (!company || typeof company !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "company" query parameter.' });
    }

    company = company.toUpperCase();

    const suggestURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_180.csv';
    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';

    // Fetch company ID mapping
    const companyResponse = await axios.get(companywithidURL);
    if (companyResponse.status !== 200 || !companyResponse.data) {
      return res.status(502).json({ error: 'Failed to retrieve company data.' });
    }

    const code = parseInt(companyResponse.data[company], 10);
    if (isNaN(code)) {
      return res.status(404).json({ error: `Company code not found for "${company}".` });
    }

    // Fetch suggestion CSV
    const suggestResponse = await axios.get(suggestURL);
    if (suggestResponse.status !== 200 || !suggestResponse.data) {
      return res.status(502).json({ error: 'Failed to retrieve suggestion data.' });
    }

    const rows = suggestResponse.data.split('\n');
    const header = rows[0].replace('\r', '').split(',');
    const codeIndex = header.indexOf('code');
    const suggestIndex = header.indexOf('suggest');

    if (codeIndex === -1 || suggestIndex === -1) {
      return res.status(500).json({ error: 'Suggestion data format is invalid.' });
    }

    let suggestion = '';
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].split(',');
      if (parseInt(row[codeIndex], 10) === code) {
        suggestion = row[suggestIndex].replace('\r', '');
        break;
      }
    }

    if (!suggestion) {
      return res.status(404).json({ error: `No suggestion found for company code "${code}".` });
    }

    return res.json({ suggest: suggestion });
  } catch (error) {
    // Use structured logging for errors
    console.error('Suggestion API error:', {
      message: error.message,
      stack: error.stack
    });
    return res.status(500).json({ error: 'Internal server error.' });
  }
};