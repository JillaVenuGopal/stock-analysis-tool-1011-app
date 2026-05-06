import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  return (
    <main aria-live="polite">
      {typeof window === "undefined" ? (
        <p role="alert" aria-busy="true">Loading content...</p>
      ) : (
        <Component {...pageProps} />
      )}
    </main>
  );
}

export default MyApp;
