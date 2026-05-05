import { useEffect } from 'react';

export default function Custom404() {
  useEffect(() => {
    document.title = '404 - Page Not Found';
  }, []);

  return (
    <main role="main" aria-labelledby="page-title" className="ig-error-page">
      <h1 id="page-title">404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <a href="/" className="ig-button ig-button--primary" aria-label="Go to homepage">Go to Homepage</a>
    </main>
  );
}
