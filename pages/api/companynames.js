import axios from 'axios';

export default async function handler(req, res) {
  const companywithidURL =
    'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';

  try {
    const response = await axios.get(companywithidURL, {
      headers: { 'Accept': 'application/json' }
    });

    if (response.status === 200 && response.data) {
      const companyNames = Object.keys(response.data);
      res.setHeader('Content-Type', 'application/json');
      res.status(200).json(companyNames);
    } else {
      res.setHeader('Content-Type', 'application/json');
      res.status(404).json({ error: 'Company data not found' });
    }
  } catch (error) {
    // Use structured logging with error codes
    console.error('API_ERROR_001: Failed to fetch company data', error);
    res.setHeader('Content-Type', 'application/json');
    res.status(500).json({ error: 'Internal server error' });
  }
}
