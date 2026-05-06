import React from "react";
import Home from "./Components/Home";
import { HashRouter } from "react-router-dom";

class App extends React.Component {
  render() {
    return (
      <HashRouter>
        {/* Skip link for keyboard users to jump to main content */}
        <a href="#main-content" className="ig-skip-link">Skip to main content</a>
        {/* Main landmark region for screen readers */}
        <main id="main-content" tabIndex={-1} role="main">
          <Home />
        </main>
      </HashRouter>
    );
  }
}

export default App;