import React from "react";
import { Typography } from "@material-ui/core";

class PageNotFound extends React.Component {
  componentDidMount() {
    document.title = "Page Not Found - Instagram";
    if (this.mainHeading) {
      this.mainHeading.focus();
    }
  }

  render() {
    return (
      <main role="main" tabIndex={-1} style={{ padding: "25px" }} ref={(el) => (this.mainHeading = el)}>
        <Typography variant="h1" component="h1" tabIndex={-1} aria-label="Page Not Found">
          Page Not Found
        </Typography>
      </main>
    );
  }
}

export default PageNotFound;
