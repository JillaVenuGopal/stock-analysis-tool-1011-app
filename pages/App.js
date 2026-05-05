import React from "react";
import Home from "./Components/Home";
import { HashRouter } from "react-router-dom";

class App extends React.Component {
  componentDidMount() {
    document.documentElement.lang = "en";
  }

  render() {
    return (
      <HashRouter>
        <main role="main" tabIndex={-1} aria-label="Main content">
          <Home />
        </main>
      </HashRouter>
    );
  }
}

export default App;
