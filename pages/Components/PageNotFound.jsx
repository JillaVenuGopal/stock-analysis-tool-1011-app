import React from "react";
import { Typography } from "@material-ui/core";

class PageNotFound extends React.Component {
  componentDidMount() {
    document.title = "404 - Page Not Found | Instagram";
    if (this.headingRef) {
      this.headingRef.focus();
    }
    console.log("PageNotFound");
  }

  headingRef = null;

  render() {
    return (
      <main role="main" style={{ padding: "25px" }}>
        <Typography
          variant="h4"
          tabIndex={-1}
          ref={(el) => (this.headingRef = el)}
          aria-label="Page not found"
        >
          Page Not Found
        </Typography>
      </main>
    );
  }
}

export default PageNotFound;
