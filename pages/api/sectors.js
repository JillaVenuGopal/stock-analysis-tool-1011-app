const axios = require("axios");

export default async (req, res, next) => {
  const sectorsURL =
    "https://raw.githubusercontent.com/saikr789/stock-analysis-tool-1011-data/master/Data/sectors.json";

  try {
    const response = await axios.get(sectorsURL);

    if (response.status === 200) {
      res.status(200).json(response.data);
    } else if (response.status === 404) {
      res.status(404).json({
        error: "Sectors data not found.",
        code: "SECTORS_NOT_FOUND",
        description: "The requested sectors data could not be found on the server."
      });
    } else {
      res.status(response.status).json({
        error: "Unexpected error occurred while fetching sectors data.",
        code: "UNEXPECTED_ERROR",
        description: `Received status code ${response.status} from data source.`
      });
    }
  } catch (error) {
    console.error("Error fetching sectors data:", error.message);
    res.status(500).json({
      error: "Internal server error while fetching sectors data.",
      code: "INTERNAL_SERVER_ERROR",
      description: error.message
    });
  }
};