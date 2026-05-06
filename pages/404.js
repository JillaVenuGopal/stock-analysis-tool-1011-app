import Head from 'next/head';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 - Page Not Found | IG Design System</title>
      </Head>
      <main role="main" aria-labelledby="page-title">
        <h1 id="page-title">404 - Page Not Found</h1>
        <p>The page you are looking for does not exist. Please check the URL or return to the <a href="/">homepage</a>.</p>
      </main>
    </>
  );
}
