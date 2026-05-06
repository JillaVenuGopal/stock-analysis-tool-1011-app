const axios = require('axios');

// Middleware to handle company details API requests
export default async (req, res, next) => {
  try {
    let company = req.query['company'];
    const companydetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companies.json';

    // Validate and sanitize input
    if (company !== undefined) {
      company = String(company).trim().toUpperCase();
      if (!/^[A-Z0-9]+$/.test(company)) {
        return res.status(400).json({
          error: 'Invalid company parameter. Only alphanumeric characters are allowed.',
          code: 'INVALID_COMPANY_PARAM'
        });
      }
    }

    const response = await axios.get(companydetailsURL);

    if (response.status === 200) {
      const companies = response.data;

      if (company === undefined) {
        // Return full list with consistent structure
        return res.status(200).json({
          data: companies,
          message: 'List of all companies'
        });
      } else if (companies.hasOwnProperty(company)) {
        // Return specific company details
        return res.status(200).json({
          data: companies[company],
          message: `Details for company ${company}`
        });
      } else {
        // Company not found
        return res.status(404).json({
          error: `Company '${company}' not found.`,
          code: 'COMPANY_NOT_FOUND'
        });
      }
    } else {
      return res.status(502).json({
        error: 'Failed to fetch company data from source.',
        code: 'EXTERNAL_DATA_ERROR'
      });
    }
  } catch (error) {
    // Log error safely
    console.error('API error:', error.message || error);
    return res.status(500).json({
      error: 'Internal server error.',
      code: 'INTERNAL_SERVER_ERROR'
    });
  }
};