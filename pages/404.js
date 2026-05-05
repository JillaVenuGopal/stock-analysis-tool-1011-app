import React from 'react';
import { Helmet } from 'react-helmet';

export default function Custom404() {
  return (
    <main role="main" aria-labelledby="page-title">
      <Helmet>
        <title>404 - Page Not Found</title>
      </Helmet>
      <h1 id="page-title">404 - Page Not Found</h1>
    </main>
  );
}