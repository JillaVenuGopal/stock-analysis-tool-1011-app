const axios = require('axios');

export default async (req, res) => {
  try {
    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';
    const response = await axios.get(companywithidURL);
    if (response.status === 200 && response.data && typeof response.data === 'object') {
      const companyNames = Object.keys(response.data);
      res.setHeader('Content-Type', 'application/json');
      res.status(200).send(JSON.stringify(companyNames));
    } else {
      res.status(404).json({ error: 'Company data not found' });
    }
  } catch (error) {
    console.error('Error fetching company data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};