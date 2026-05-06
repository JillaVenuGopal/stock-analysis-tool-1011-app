const axios = require('axios');

export default async (req, res, next) => {
  try {
    let company = req.query['company'];
    if (!company || typeof company !== 'string' || company.trim() === '') {
      res.status(400).json({
        error: {
          code: 'INVALID_REQUEST',
          message: 'Missing or invalid "company" query parameter. Please provide a valid company symbol.'
        }
      });
      return;
    }

    company = company.toUpperCase().trim();

    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';
    const stockdetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock';

    const companyResponse = await axios.get(companywithidURL);
    if (companyResponse.status !== 200) {
      res.status(503).json({
        error: {
          code: 'SERVICE_UNAVAILABLE',
          message: 'Unable to retrieve company data at this time. Please try again later.'
        }
      });
      return;
    }

    const companywithid = companyResponse.data;
    const code = parseInt(companywithid[company], 10);

    if (isNaN(code)) {
      res.status(404).json({
        error: {
          code: 'COMPANY_NOT_FOUND',
          message: `Company symbol '${company}' not found.`
        }
      });
      return;
    }

    const stockResponse = await axios.get(`${stockdetailsURL}/${code}.csv`);
    if (stockResponse.status !== 200) {
      res.status(503).json({
        error: {
          code: 'SERVICE_UNAVAILABLE',
          message: 'Unable to retrieve stock details at this time. Please try again later.'
        }
      });
      return;
    }

    const rows = stockResponse.data.split('\n');
    const header = rows[0].split(',').map(h => h.trim());
    const stockdetails = rows.slice(1).map(row => {
      const cols = row.split(',');
      return cols.reduce((result, field, index) => {
        const key = header[index];
        if (key) {
          result[key] = field.trim();
        }
        return result;
      }, {});
    });

    res.status(200).json(stockdetails);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred. Please try again later.'
      }
    });
  }
};