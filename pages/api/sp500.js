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
        if (!row.trim()) continue; // skip empty rows
        const cols = row.split(',').map(c => c.trim());

        if (cols.length !== header.length) {
          // Skip rows with mismatched columns
          continue;
        }

        const result = header.reduce((acc, key, index) => {
          acc[key] = cols[index];
          return acc;
        }, {});

        sp500details.push(result);
      }

      res.status(200).json({ data: sp500details });
    } else {
      res.status(response.status).json({
        error: {
          code: response.status,
          message: 'Failed to fetch S&P 500 data from source.'
        }
      });
    }
  } catch (error) {
    console.error('Error fetching S&P 500 data:', error);
    res.status(500).json({
      error: {
        code: 500,
        message: 'Internal server error while fetching S&P 500 data.'
      }
    });
  }
};