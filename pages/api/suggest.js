const axios = require('axios');

/**
 * API handler to fetch suggestion based on company code.
 * Validates input, handles errors with meaningful messages,
 * and returns JSON with appropriate headers.
 */
export default async (req, res) => {
  try {
    let company = req.query['company'];

    // Input validation: company must be a non-empty string of letters
    if (!company || typeof company !== 'string' || !/^[a-zA-Z]+$/.test(company)) {
      return res.status(400).json({ error: 'Invalid company parameter. Must be alphabetic string.' });
    }

    company = company.toUpperCase();

    const suggestURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_180.csv';
    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';

    // Fetch company with id JSON
    const companyRes = await axios.get(companywithidURL);
    if (companyRes.status !== 200) {
      return res.status(502).json({ error: 'Failed to fetch company data.' });
    }

    const code = parseInt(companyRes.data[company], 10);
    if (isNaN(code)) {
      return res.status(404).json({ error: 'Company code not found.' });
    }

    // Fetch suggestion CSV
    const suggestRes = await axios.get(suggestURL);
    if (suggestRes.status !== 200) {
      return res.status(502).json({ error: 'Failed to fetch suggestion data.' });
    }

    const rows = suggestRes.data.split('\n');
    const header = rows[0].replace(/\r/g, '').split(',');
    const codeIndex = header.indexOf('code');
    const suggestIndex = header.indexOf('suggest');

    if (codeIndex === -1 || suggestIndex === -1) {
      return res.status(500).json({ error: 'Suggestion data format invalid.' });
    }

    let suggestion = '';
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].split(',');
      if (parseInt(row[codeIndex], 10) === code) {
        suggestion = row[suggestIndex].replace(/\r/g, '');
        break;
      }
    }

    res.setHeader('Content-Type', 'application/json');
    return res.status(200).json({ suggest: suggestion });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};