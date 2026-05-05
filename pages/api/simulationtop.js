const axios = require('axios');

export default async (req, res, next) => {
  try {
    // Validate and sanitize 'days' parameter
    const daysParam = req.query['days'];
    const days = Number(daysParam);
    if (!days || days <= 0 || !Number.isInteger(days)) {
      return res.status(400).json({ error: 'Invalid "days" query parameter. It must be a positive integer.' });
    }

    // Construct URL dynamically
    const topurl = `https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_${days}.csv`;

    const response = await axios.get(topurl);

    if (response.status !== 200) {
      return res.status(502).json({ error: 'Failed to fetch data from source.' });
    }

    const data = response.data;
    const rows = data.trim().split('\n');
    if (rows.length < 2) {
      return res.status(204).json([]); // No content
    }

    const header = rows[0].split(',');
    const codeIndex = header.indexOf('code');
    const companyIndex = header.indexOf('company');
    const actualIndex = header.indexOf('actual');
    const predIndex = header.indexOf('predicted');
    const minIndex = header.indexOf('minimum');
    const maxIndex = header.indexOf('maximum');

    if ([codeIndex, companyIndex, actualIndex, predIndex, minIndex, maxIndex].some(i => i === -1)) {
      return res.status(500).json({ error: 'CSV header missing required fields.' });
    }

    const resultArray = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].split(',');
      if (row.length !== header.length) {
        // Skip malformed rows
        continue;
      }

      // Parse floats safely
      const parseSafeFloat = (value) => {
        const num = Number(value);
        return Number.isNaN(num) ? null : Number(num.toFixed(6));
      };

      const actual = parseSafeFloat(row[actualIndex]);
      const predicted = parseSafeFloat(row[predIndex]);
      let minimum = parseSafeFloat(row[minIndex]);
      let maximum = parseSafeFloat(row[maxIndex]);

      if (minimum === null) minimum = actual;
      if (maximum === null) maximum = actual;

      if (actual === null || predicted === null) {
        // Skip rows with invalid critical data
        continue;
      }

      resultArray.push({
        id: i,
        code: row[codeIndex],
        company: row[companyIndex],
        actual: actual,
        predicted: predicted,
        minimum: minimum,
        maximum: maximum
      });
    }

    res.status(200).json(resultArray);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
};