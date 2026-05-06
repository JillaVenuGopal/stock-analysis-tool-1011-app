const axios = require('axios');

export default async (req, res, next) => {
  try {
    const sectorsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sectors.json';
    const response = await axios.get(sectorsURL);

    if (response.status === 200) {
      res.setHeader('Content-Type', 'application/json');
      res.status(200).send(response.data);
    } else {
      res.status(response.status).json({
        error: {
          code: response.status,
          message: 'Failed to retrieve sector data. Please try again later.',
          guidance: 'If the problem persists, contact support.'
        }
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: {
        code: 500,
        message: 'Internal server error occurred while fetching sector data.',
        guidance: 'Please try again later or contact support if the issue continues.'
      }
    });
  }
};