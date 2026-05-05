const axios = require('axios');

/**
 * API handler to fetch company details.
 * Validates and sanitizes input to ensure accessibility and security.
 */
export default async (req, res, next) => {
  try {
    let company = req.query['company'];
    const companydetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companies.json';

    // Validate and sanitize 'company' parameter
    if (company !== undefined) {
      if (typeof company !== 'string' || !/^[a-zA-Z0-9]+$/.test(company)) {
        return res.status(400).json({
          error: 'Invalid company parameter. Only alphanumeric characters are allowed.'
        });
      }
      company = company.toUpperCase();
    }

    const response = await axios.get(companydetailsURL);

    if (response.status === 200) {
      const companies = response.data;
      res.setHeader('Content-Type', 'application/json');

      if (company === undefined) {
        return res.status(200).json(companies);
      } else if (companies.hasOwnProperty(company)) {
        return res.status(200).json(companies[company]);
      } else {
        return res.status(404).json({
          error: `Company '${company}' not found.`
        });
      }
    } else {
      return res.status(502).json({
        error: 'Failed to fetch company data from upstream service.'
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Internal server error. Please try again later.'
    });
  }
};