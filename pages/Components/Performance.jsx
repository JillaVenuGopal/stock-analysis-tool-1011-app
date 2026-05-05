import React from "react";

class Performance extends React.Component {
  componentDidMount = () => {
    console.log("Performance");
  };

  render() {
    return (
      <main aria-label="Performance metrics">
        <h1>Performance</h1>
      </main>
    );
  }
}

export default Performance;
