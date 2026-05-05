import React from "react";
import Home from "./Components/Home";
import { HashRouter } from "react-router-dom";

class App extends React.Component {
  render() {
    return (
      <HashRouter>
        {/* Skip link to allow keyboard users to bypass navigation */}
        <a href="#main-content" className="ig-skip-link">Skip to main content</a>
        {/* Main landmark region for assistive technologies */}
        <main id="main-content" tabIndex={-1}>
          <Home />
        </main>
      </HashRouter>
    );
  }
}

export default App;
