const axios = require('axios');

export default async (req, res, next) => {
  try {
    let company = req.query['company'];

    if (!company || typeof company !== 'string' || company.trim() === '') {
      return res.status(400).json({
        error: 'Missing or invalid "company" query parameter. Please provide a valid company code.'
      });
    }

    company = company.toUpperCase();

    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';
    const stockdetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock';

    // Fetch company with ID mapping
    const companyResponse = await axios.get(companywithidURL);

    if (companyResponse.status !== 200 || !companyResponse.data) {
      return res.status(503).json({
        error: 'Service unavailable. Unable to retrieve company data at this time.'
      });
    }

    const companywithid = companyResponse.data;
    const code = parseInt(companywithid[company], 10);

    if (isNaN(code)) {
      return res.status(404).json({
        error: `Company code for '${company}' not found.`
      });
    }

    // Fetch stock details CSV
    const stockResponse = await axios.get(`${stockdetailsURL}/${code}.csv`);

    if (stockResponse.status !== 200 || !stockResponse.data) {
      return res.status(503).json({
        error: 'Service unavailable. Unable to retrieve stock details at this time.'
      });
    }

    const stockdetails = [];
    const rows = stockResponse.data.split('\n');
    const header = rows[0].split(',').map(h => h.trim());

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (!row.trim()) continue; // skip empty lines
      const cols = row.split(',');
      const result = cols.reduce((result, field, index) => {
        result[header[index]] = field.trim();
        return result;
      }, {});
      stockdetails.push(result);
    }

    return res.status(200).json(stockdetails);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Internal server error. Please try again later.'
    });
  }
};