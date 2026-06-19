export default function Footer() {
  return (
    <footer
      style={{
        background: "#0B1120",
        color: "white",
        marginTop: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "auto",
          padding: "60px 30px",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "40px",
        }}
      >
        <div>
          <h2>GNIT LTD</h2>

          <p>
            Engineering Critical Infrastructure for Africa.
          </p>

          <p style={{ color: "#94A3B8" }}>
            RC 1551039
          </p>
        </div>

        <div>
          <h3>Business Units</h3>

          <p>GNIT EPC & Infrastructure</p>
          <p>GNIT Energy</p>
          <p>GNIT ICT</p>
          <p>GNIT Security</p>
        </div>

        <div>
          <h3>Contact</h3>

          <p>info@gnit-ltd.com</p>
          <p>+234 805 999 1118</p>
          <p>Abuja, Nigeria</p>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          borderTop: "1px solid #1E293B",
          padding: "20px",
        }}
      >
        © {new Date().getFullYear()} GNIT LTD. All Rights Reserved.
      </div>
    </footer>
  );
}