import React from "react";
import Home from "./Components/Home";
import { HashRouter } from "react-router-dom";

class App extends React.Component {
  render() {
    return (
      <HashRouter>
        <main role="main">
          <Home />
        </main>
      </HashRouter>
    );
  }
}

export default App;
