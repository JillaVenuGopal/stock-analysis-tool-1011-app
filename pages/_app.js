import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  if (typeof window === "undefined") {
    return null;
  }

  return (
    <main role="main" tabIndex={-1} aria-label="Application Content">
      <Component {...pageProps} />
    </main>
  );
}

export default MyApp;
