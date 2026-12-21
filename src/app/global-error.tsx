"use client";

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        <main
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            background: "#fafaf9",
            padding: "24px",
          }}
        >
          <section style={{ maxWidth: "680px", textAlign: "center" }}>
            <p style={{ color: "#c02f2d", fontWeight: 700, textTransform: "uppercase" }}>
              Drain Solutions Plus
            </p>
            <h1 style={{ color: "#014485" }}>A problem interrupted the page</h1>
            <p style={{ color: "#57534e", lineHeight: 1.7 }}>
              Please retry. If the problem continues, use the contact page to reach our team.
            </p>
            <button
              type="button"
              onClick={retry}
              style={{
                border: 0,
                borderRadius: "6px",
                background: "#014485",
                color: "white",
                padding: "12px 20px",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {process.env.NODE_ENV === "development" && error.message ? (
              <pre style={{ marginTop: "24px", textAlign: "left", color: "#7f1d1d" }}>
                {error.message}
              </pre>
            ) : null}
          </section>
        </main>
      </body>
    </html>
  );
}
