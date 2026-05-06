const axios = require("axios");

export default async (req, res) => {
  try {
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const response = await axios.get(companywithidURL);

    if (response.status === 200) {
      const companyNames = Object.keys(response.data);
      res.setHeader('Content-Type', 'application/json');
      res.status(200).send({
        dataType: 'companyNamesList',
        description: 'List of company names retrieved from the data source',
        data: companyNames
      });
    } else {
      res.setHeader('Content-Type', 'application/json');
      res.status(404).send({
        error: {
          code: 404,
          message: 'Company names data not found',
          description: 'The requested resource could not be found on the server.'
        }
      });
    }
  } catch (error) {
    console.error(error);
    res.setHeader('Content-Type', 'application/json');
    res.status(500).send({
      error: {
        code: 500,
        message: 'Internal server error',
        description: 'An unexpected error occurred while processing the request.'
      }
    });
  }
};