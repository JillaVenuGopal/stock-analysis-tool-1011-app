const axios = require('axios');

export default async (req, res) => {
  try {
    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';

    const response = await axios.get(companywithidURL);

    if (response.status === 200 && response.data) {
      const companyNames = Object.keys(response.data);

      // Return structured JSON with metadata for accessibility
      res.setHeader('Content-Type', 'application/json');
      res.status(200).json({
        count: companyNames.length,
        companies: companyNames,
        description: 'List of company names retrieved from the data source.'
      });
    } else {
      res.setHeader('Content-Type', 'application/json');
      res.status(404).json({
        error: {
          code: 404,
          message: 'Company data not found.',
          description: 'The requested company data could not be retrieved from the source.'
        }
      });
    }
  } catch (error) {
    console.error(error);
    res.setHeader('Content-Type', 'application/json');
    res.status(500).json({
      error: {
        code: 500,
        message: 'Internal server error.',
        description: 'An unexpected error occurred while processing the request.'
      }
    });
  }
};