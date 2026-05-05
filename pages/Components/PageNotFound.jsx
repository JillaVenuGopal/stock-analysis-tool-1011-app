import { Typography } from "@material-ui/core";
import React from "react";

class PageNotFound extends React.Component {
  componentDidMount() {
    // Set focus to heading for screen reader users
    if (this.headingRef) {
      this.headingRef.focus();
    }
    console.log("PageNotFound");
  }

  render() {
    return (
      <main style={{ padding: "25px" }}>
        <Typography
          variant="h4"
          tabIndex={-1}
          ref={(el) => {
            this.headingRef = el;
          }}
          aria-label="Page Not Found"
        >
          Page Not Found
        </Typography>
      </main>
    );
  }
}

export default PageNotFound;
