const axios = require('axios');

export default async (req, res, next) => {
  try {
    const type = req.query['type'];
    const num = parseInt(req.query['num'], 10);

    // Validate 'type' - allow only alphanumeric and underscore, max length 20
    if (!type || !/^\w{1,20}$/.test(type)) {
      return res.status(400).json({ error: "Invalid 'type' parameter. It must be alphanumeric and up to 20 characters." });
    }

    // Validate 'num' - must be a positive integer between 1 and 100
    if (isNaN(num) || num < 1 || num > 100) {
      return res.status(400).json({ error: "Invalid 'num' parameter. It must be a number between 1 and 100." });
    }

    const topurl = `https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Top/type_180.csv`.replace('type', type);

    const response = await axios.get(topurl);

    if (response.status === 200) {
      const data = response.data;
      const rows = data.split('\n');
      const header = rows[0].split(',');
      const companyIndex = header.indexOf('company');

      if (companyIndex === -1) {
        return res.status(500).json({ error: "Data format error: 'company' column not found." });
      }

      const topdetails = [];
      for (let i = 1; i <= num && i < rows.length; i++) {
        const row = rows[i];
        if (!row) continue;
        const cols = row.split(',');
        const companyName = cols[companyIndex]?.trim();
        if (companyName) {
          topdetails.push(companyName);
        }
      }

      return res.status(200).json({ companies: topdetails });
    } else {
      return res.status(response.status).json({ error: `Failed to fetch data: HTTP ${response.status}` });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error occurred.' });
  }
};