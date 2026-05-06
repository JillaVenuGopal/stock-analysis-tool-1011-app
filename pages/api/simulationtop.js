const axios = require('axios');

export default async (req, res, next) => {
  try {
    // Validate and sanitize 'days' query parameter
    const daysRaw = req.query['days'];
    const days = Number(daysRaw);
    if (!days || isNaN(days) || days <= 0) {
      return res.status(400).json({ error: 'Invalid "days" query parameter. It must be a positive number.' });
    }

    // Construct URL dynamically and safely
    const topurl = `https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/simres_${days}.csv`;

    const response = await axios.get(topurl);

    if (response.status !== 200) {
      return res.status(404).json({ error: 'Data not found for the specified days.' });
    }

    const data = response.data;
    const rows = data.trim().split('\n');
    const header = rows[0].split(',');

    const codeindex = header.indexOf('code');
    const companyindex = header.indexOf('company');
    const actualindex = header.indexOf('actual');
    const predindex = header.indexOf('predicted');
    const minindex = header.indexOf('minimum');
    const maxindex = header.indexOf('maximum');

    if ([codeindex, companyindex, actualindex, predindex, minindex, maxindex].some(i => i === -1)) {
      return res.status(500).json({ error: 'CSV header missing required columns.' });
    }

    const resultArray = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].split(',');
      if (row.length !== header.length) {
        // Skip malformed rows
        continue;
      }

      const actualVal = parseFloat(row[actualindex]);
      const minVal = parseFloat(row[minindex]);
      const maxVal = parseFloat(row[maxindex]);

      const result = {
        id: i,
        code: row[codeindex],
        company: row[companyindex],
        actual: isNaN(actualVal) ? null : actualVal.toFixed(6),
        predicted: isNaN(parseFloat(row[predindex])) ? null : parseFloat(row[predindex]).toFixed(6),
        minimum: isNaN(minVal) ? (isNaN(actualVal) ? null : actualVal.toFixed(6)) : minVal.toFixed(6),
        maximum: isNaN(maxVal) ? (isNaN(actualVal) ? null : actualVal.toFixed(6)) : maxVal.toFixed(6),
      };

      resultArray.push(result);
    }

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(resultArray);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
};