import React from "react";
import { Typography } from "@material-ui/core";

class PageNotFound extends React.Component {
  componentDidMount = () => {
    console.log("PageNotFound");
  };

  render() {
    return (
      <main role="main" aria-labelledby="page-title" style={{ padding: "2rem" }}>
        <Typography id="page-title" variant="h1" component="h1" gutterBottom>
          Page Not Found
        </Typography>
      </main>
    );
  }
}

export default PageNotFound;
