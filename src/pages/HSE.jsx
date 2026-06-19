export default function HSE() {
  return (
    <>
      <section
        style={{
          background: "#0F172A",
          color: "white",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h1>HSE & Quality</h1>
        </div>
      </section>

      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Our Commitment</h2>

          <p>
            GNIT is committed to maintaining the highest standards
            of Health, Safety, Environment and Quality.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            <div className="card">Zero Harm Philosophy</div>
            <div className="card">Quality Assurance</div>
            <div className="card">Environmental Stewardship</div>
            <div className="card">Continuous Improvement</div>
          </div>
        </div>
      </section>
    </>
  );
}