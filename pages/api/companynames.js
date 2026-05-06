const axios = require("axios");

export default async (req, res) => {
  try {
    const companywithidURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json";
    const response = await axios.get(companywithidURL);
    if (response.status === 200) {
      const companyData = response.data;
      const companyNames = Object.keys(companyData);
      // Send structured JSON with metadata for accessibility
      res.setHeader('Content-Type', 'application/json');
      res.status(200).send({
        "dataType": "companyNamesList",
        "count": companyNames.length,
        "items": companyNames
      });
    } else {
      res.setHeader('Content-Type', 'application/json');
      res.status(404).send({
        "error": {
          "code": 404,
          "message": "Company data not found"
        }
      });
    }
  } catch (error) {
    console.error(error);
    res.setHeader('Content-Type', 'application/json');
    res.status(500).send({
      "error": {
        "code": 500,
        "message": "Internal server error"
      }
    });
  }
};