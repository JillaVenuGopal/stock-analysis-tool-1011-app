const axios = require("axios");

export default async (req, res, next) => {
  const sectorsURL =
    "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sectors.json";

  try {
    const response = await axios.get(sectorsURL);

    if (response.status === 200) {
      // Send JSON data with proper content-type
      res.status(200).json(response.data);
    } else {
      // Provide meaningful error message and status
      res.status(response.status).json({
        error: {
          message: "Failed to fetch sectors data.",
          status: response.status
        }
      });
    }
  } catch (error) {
    // Log error with structured context
    console.error("Error fetching sectors data:", error.message || error);

    // Send accessible error response
    res.status(500).json({
      error: {
        message: "Internal server error while fetching sectors data.",
        status: 500
      }
    });
  }
};