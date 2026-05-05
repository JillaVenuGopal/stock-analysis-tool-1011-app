const axios = require('axios');

export default async (req, res, next) => {
  try {
    const sp500URL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sp500.csv';

    const response = await axios.get(sp500URL);

    if (response.status === 200) {
      const sp500details = [];
      const rows = response.data.split('\n');
      const header = rows[0].split(',').map(h => h.trim());

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row.trim()) continue; // Skip empty lines
        const cols = row.split(',');
        const result = {};

        header.forEach((key, index) => {
          result[key] = cols[index] ? cols[index].trim() : '';
        });

        sp500details.push(result);
      }

      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.status(200).json({
        meta: {
          source: sp500URL,
          count: sp500details.length,
          description: 'S&P 500 stock details parsed from CSV source',
          retrievedAt: new Date().toISOString()
        },
        data: sp500details
      });
    } else {
      res.status(502).json({
        error: {
          code: 502,
          message: 'Failed to retrieve S&P 500 data from source',
          source: sp500URL
        }
      });
    }
  } catch (error) {
    console.error('Error fetching S&P 500 data:', error);
    res.status(500).json({
      error: {
        code: 500,
        message: 'Internal server error while processing S&P 500 data request'
      }
    });
  }
};