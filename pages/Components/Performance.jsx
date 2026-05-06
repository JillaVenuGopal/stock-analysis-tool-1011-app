import React from "react";

class Performance extends React.Component {
  componentDidMount = () => {
    console.log("Performance");
  };

  render() {
    return (
      <section aria-label="Performance section">
        <h1>Performance</h1>
      </section>
    );
  }
}

export default Performance;
