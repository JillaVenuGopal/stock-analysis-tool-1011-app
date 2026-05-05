const axios = require('axios');

export default async (req, res, next) => {
  const sectorsURL = 'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sectors.json';
  try {
    const response = await axios.get(sectorsURL);
    if (response.status === 200) {
      res.status(200).json(response.data);
    } else {
      res.status(response.status).json({
        error: {
          code: response.status,
          message: 'Failed to fetch sector data.',
          details: response.statusText || 'Unknown error occurred.'
        }
      });
    }
  } catch (error) {
    console.error('Error fetching sector data:', error.message || error);
    res.status(500).json({
      error: {
        code: 500,
        message: 'Internal server error while fetching sector data.',
        details: error.message || 'Unknown error occurred.'
      }
    });
  }
};