import React from 'react';

export default function Custom404() {
  return (
    <main role="main" aria-labelledby="pageTitle" className="ig-error-page">
      <h1 id="pageTitle" role="alert" aria-live="assertive" tabIndex={-1}>
        404 - Page Not Found
      </h1>
    </main>
  );
}