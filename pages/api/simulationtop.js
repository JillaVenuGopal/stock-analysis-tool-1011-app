import axios from 'axios';

export default async (req, res) => {
  try {
    const days = req.query.days;

    // Validate 'days' parameter: must be a positive integer
    if (!days || !/^\d+$/.test(days)) {
      return res.status(400).json({
        error: 'Invalid query parameter: days must be a positive integer.',
        code: 'INVALID_QUERY_PARAM'
      });
    }

    const topurl = `https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_${days}.csv`;

    const response = await axios.get(topurl);

    if (response.status !== 200) {
      return res.status(404).json({
        error: 'Data not found for the specified days parameter.',
        code: 'DATA_NOT_FOUND'
      });
    }

    const data = response.data;
    const rows = data.trim().split('\n');
    if (rows.length < 2) {
      return res.status(204).json({
        message: 'No data available for the specified days parameter.'
      });
    }

    const header = rows[0].split(',');
    const codeIndex = header.indexOf('code');
    const companyIndex = header.indexOf('company');
    const actualIndex = header.indexOf('actual');
    const predIndex = header.indexOf('predicted');
    const minIndex = header.indexOf('minimum');
    const maxIndex = header.indexOf('maximum');

    // Validate header indices
    if ([codeIndex, companyIndex, actualIndex, predIndex, minIndex, maxIndex].some(i => i === -1)) {
      return res.status(500).json({
        error: 'CSV header missing required columns.',
        code: 'INVALID_DATA_FORMAT'
      });
    }

    const resultData = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].split(',');
      if (row.length !== header.length) {
        // Skip malformed rows
        continue;
      }

      // Parse float values safely
      const parseSafeFloat = (val) => {
        const num = parseFloat(val);
        return isNaN(num) ? null : num;
      };

      const actual = parseSafeFloat(row[actualIndex]);
      const predicted = parseSafeFloat(row[predIndex]);
      let minimum = parseSafeFloat(row[minIndex]);
      let maximum = parseSafeFloat(row[maxIndex]);

      // Fallback to actual if min/max are null
      if (minimum === null) minimum = actual;
      if (maximum === null) maximum = actual;

      // Skip row if actual or predicted is null (invalid data)
      if (actual === null || predicted === null) {
        continue;
      }

      resultData.push({
        id: i,
        code: row[codeIndex],
        company: row[companyIndex],
        actual: actual.toFixed(6),
        predicted: predicted.toFixed(6),
        minimum: minimum.toFixed(6),
        maximum: maximum.toFixed(6)
      });
    }

    res.status(200).json(resultData);
  } catch (error) {
    console.error('API error:', error);
    res.status(500).json({
      error: 'Internal server error.',
      code: 'INTERNAL_ERROR'
    });
  }
};