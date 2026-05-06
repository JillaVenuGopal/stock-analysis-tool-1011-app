const axios = require("axios");

export default async (req, res, next) => {
  try {
    const sectorsURL =
      "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sectors.json";
    const response = await axios.get(sectorsURL);
    if (response.status === 200) {
      res.status(200).json(response.data);
    } else {
      res.status(response.status).json({
        error: {
          message: `Failed to fetch sectors data. Status code: ${response.status}`,
          code: response.status
        }
      });
    }
  } catch (error) {
    console.error("Error fetching sectors data:", error);
    res.status(500).json({
      error: {
        message: "Internal server error while fetching sectors data.",
        details: error.message
      }
    });
  }
};