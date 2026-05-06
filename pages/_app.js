import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  return (
    <main role="main" aria-live="polite">
      {typeof window === "undefined" ? (
        <p aria-hidden="true">Loading...</p>
      ) : (
        <Component {...pageProps} />
      )}
    </main>
  );
}

export default MyApp;
