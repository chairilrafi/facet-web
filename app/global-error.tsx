"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F8FAFC",
          color: "#0A1533",
          fontFamily: "Inter, system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "560px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#F6ECD9",
              color: "#7A5418",
              borderRadius: "9999px",
              padding: "6px 14px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "9999px",
                background: "#C08A3E",
              }}
            />
            500 · Server gagal memproses
          </div>

          <h1
            style={{
              margin: "20px 0 0",
              fontSize: "34px",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              fontWeight: 600,
            }}
          >
            Ada yang terputus di tengah jalan
          </h1>

          <p
            style={{
              margin: "14px auto 0",
              fontSize: "15px",
              lineHeight: 1.65,
              color: "rgba(10, 21, 51, 0.72)",
              maxWidth: "460px",
            }}
          >
            Aplikasi mengalami gangguan fatal sementara. Booking dan pembayaran Anda tetap aman.
            Coba muat ulang halaman ini.
          </p>

          <div
            style={{
              marginTop: "28px",
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={reset}
              style={{
                height: "46px",
                padding: "0 24px",
                borderRadius: "9999px",
                border: "none",
                background: "#2F5FE0",
                color: "#FFFFFF",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Coba lagi
            </button>
            <a
              href="/"
              style={{
                height: "46px",
                padding: "0 22px",
                borderRadius: "9999px",
                border: "1px solid #DFE5EE",
                background: "#FFFFFF",
                color: "#0A1533",
                fontSize: "14px",
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              Kembali ke beranda
            </a>
          </div>

          {error?.digest ? (
            <p
              style={{
                marginTop: "24px",
                fontSize: "11px",
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
                color: "rgba(10, 21, 51, 0.45)",
              }}
            >
              ref: {error.digest}
            </p>
          ) : null}
        </main>
      </body>
    </html>
  );
}
