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
      res.setHeader('Content-Type', 'application/json');
      res.status(response.status).send({
        error: {
          code: response.status,
          message: 'Failed to fetch sectors data from the source.',
          details: 'Please try again later or contact support.'
        }
      });
    }
  } catch (error) {
    console.error(error);
    res.setHeader('Content-Type', 'application/json');
    res.status(500).send({
      error: {
        code: 500,
        message: 'Internal server error while fetching sectors data.',
        details: 'Please try again later or contact support.'
      }
    });
  }
};