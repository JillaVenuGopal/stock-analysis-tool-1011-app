const axios = require('axios');

export default async (req, res, next) => {
  try {
    const companywithidURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/companywithid.json';
    const previousdaystockdetailsURL =
      'https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/Stock/previousdaystockdetails.csv';

    let company = req.query['company'];

    // Helper function to parse CSV data into JSON
    const parseCSV = (csvData) => {
      const previousdaystockdetails = [];
      const rows = csvData.split('\n').filter(row => row.trim() !== '');
      if (rows.length < 2) return [];
      const header = rows[0].split(',').map(h => h.trim());
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const cols = row.split(',');
        if (cols.length !== header.length) continue; // skip malformed rows
        const result = cols.reduce((result, field, index) => {
          result[header[index].replace(/(\r\n|\n|\r)/gm, '')] =
            field.replace(/(\r\n|\n|\r)/gm, '');
          return result;
        }, {});
        previousdaystockdetails.push(result);
      }
      return previousdaystockdetails;
    };

    if (company === undefined) {
      const response = await axios.get(previousdaystockdetailsURL);
      if (response.status === 200 && response.data) {
        const previousdaystockdetails = parseCSV(response.data);
        if (previousdaystockdetails.length === 0) {
          return res.status(204).set('Content-Type', 'application/json').send({ message: 'No stock details available' });
        }
        return res.status(200).set('Content-Type', 'application/json').send(previousdaystockdetails);
      } else {
        return res.status(404).set('Content-Type', 'application/json').send({ error: 'Stock details not found' });
      }
    } else {
      company = company.toUpperCase();
      const companyResponse = await axios.get(companywithidURL);
      if (companyResponse.status === 200 && companyResponse.data) {
        const companywithid = companyResponse.data;
        const code = parseInt(companywithid[company]);
        if (isNaN(code)) {
          return res.status(404).set('Content-Type', 'application/json').send({ error: 'Company code not found' });
        }

        const stockResponse = await axios.get(previousdaystockdetailsURL);
        if (stockResponse.status === 200 && stockResponse.data) {
          const rows = stockResponse.data.split('\n').filter(row => row.trim() !== '');
          if (rows.length < 2) {
            return res.status(204).set('Content-Type', 'application/json').send({ message: 'No stock details available' });
          }
          const header = rows[0].split(',').map(h => h.trim());
          const codeindex = header.indexOf('Code');
          if (codeindex === -1) {
            return res.status(500).set('Content-Type', 'application/json').send({ error: 'Malformed stock data' });
          }

          for (let i = 1; i < rows.length; i++) {
            const cols = rows[i].split(',');
            if (cols.length !== header.length) continue; // skip malformed rows
            if (parseInt(cols[codeindex]) === code) {
              const result = cols.reduce((result, field, index) => {
                result[header[index].replace(/(\r\n|\n|\r)/gm, '')] =
                  field.replace(/(\r\n|\n|\r)/gm, '');
                return result;
              }, {});
              return res.status(200).set('Content-Type', 'application/json').send(result);
            }
          }
          return res.status(404).set('Content-Type', 'application/json').send({ error: 'Stock details for company not found' });
        } else {
          return res.status(404).set('Content-Type', 'application/json').send({ error: 'Stock details not found' });
        }
      } else {
        return res.status(404).set('Content-Type', 'application/json').send({ error: 'Company data not found' });
      }
    }
  } catch (error) {
    console.error(error);
    return res.status(500).set('Content-Type', 'application/json').send({ error: 'Internal server error' });
  }
};