import React from "react";
import { Typography, Box } from "@material-ui/core";

class PageNotFound extends React.Component {
  componentDidMount() {
    document.title = "Page Not Found - Instagram";
    console.log("PageNotFound");
  }

  render() {
    return (
      <main aria-label="Page Not Found">
        <Box p={3}>
          <Typography variant="h4" component="h1">
            Page Not Found
          </Typography>
        </Box>
      </main>
    );
  }
}

export default PageNotFound;
