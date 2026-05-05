const axios = require('axios');

/**
 * API handler to fetch company details.
 * Supports optional 'company' query parameter (case-insensitive).
 * Returns JSON with semantic structure and descriptive error messages.
 */
export default async (req, res, next) => {
  try {
    let company = req.query['company'];
    const companydetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companies.json';

    // Validate 'company' parameter if provided
    if (company !== undefined && typeof company !== 'string') {
      return res.status(400).json({
        error: {
          code: 'invalid_parameter',
          message: "The 'company' query parameter must be a string."
        }
      });
    }

    const response = await axios.get(companydetailsURL);

    if (response.status === 200) {
      const companies = response.data;

      if (!company) {
        // Return all companies with semantic metadata
        return res.status(200).json({
          dataType: 'companiesList',
          count: Object.keys(companies).length,
          companies
        });
      }

      company = company.toUpperCase();

      if (!companies.hasOwnProperty(company)) {
        return res.status(404).json({
          error: {
            code: 'company_not_found',
            message: `Company '${company}' not found in the dataset.`
          }
        });
      }

      // Return single company details with semantic metadata
      return res.status(200).json({
        dataType: 'companyDetails',
        companyCode: company,
        details: companies[company]
      });
    } else {
      return res.status(502).json({
        error: {
          code: 'bad_gateway',
          message: 'Failed to fetch company data from upstream source.'
        }
      });
    }
  } catch (error) {
    console.error('API error:', error);
    return res.status(500).json({
      error: {
        code: 'internal_server_error',
        message: 'An unexpected error occurred while processing your request.'
      }
    });
  }
};