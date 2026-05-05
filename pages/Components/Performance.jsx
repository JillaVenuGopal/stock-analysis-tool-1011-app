import React from "react";

class Performance extends React.Component {
  componentDidMount = () => {
    console.log("Performance");
  };

  render() {
    return <section aria-label="Performance section">Performance</section>;
  }
}

export default Performance;
