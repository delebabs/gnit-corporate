export default function Home() {
  return (
    <>
      {/* HERO */}
      <section
        style={{
          background: "#0F172A",
          color: "white",
          padding: "100px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <p
            style={{
              color: "#16A34A",
              fontWeight: "bold",
            }}
          >
            GNIT LTD | RC 1551039
          </p>

          <h1>Engineering Critical Infrastructure for Africa</h1>

          <p
            style={{
              maxWidth: "700px",
              fontSize: "1.2rem",
            }}
          >
            GNIT LTD delivers integrated EPC, Renewable Energy,
            ICT, Security and Infrastructure solutions for
            government, commercial and industrial clients.
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>About GNIT</h2>

          <p>
            GNIT LTD is a multidisciplinary Engineering,
            Procurement and Construction company providing
            integrated infrastructure solutions across
            Energy, ICT, Security and Critical Infrastructure sectors.
          </p>
        </div>
      </section>

      {/* BUSINESS UNITS */}
      <section
        style={{
          background: "#F8FAFC",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Strategic Business Units</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "20px",
            }}
          >
            <div className="card">
              <h3>GNIT EPC & Infrastructure</h3>
            </div>

            <div className="card">
              <h3>GNIT Energy</h3>
            </div>

            <div className="card">
              <h3>GNIT ICT</h3>
            </div>

            <div className="card">
              <h3>GNIT Security</h3>
            </div>
          </div>
        </div>
      </section>

      {/* SMART COMMUNITIES */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>GNIT Smart Communities™</h2>

          <p>
            Integrated estate and community infrastructure
            solutions combining renewable energy, fibre optic
            connectivity, enterprise networking, CCTV surveillance,
            access control, smart automation and centralized
            management systems.
          </p>
        </div>
      </section>

      {/* WHY GNIT */}
      <section
        style={{
          background: "#F8FAFC",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Why GNIT</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "20px",
            }}
          >
            <div className="card">
              <h3>Integrated Delivery</h3>
              <p>EPC, Energy, ICT and Security under one roof.</p>
            </div>

            <div className="card">
              <h3>Engineering Excellence</h3>
              <p>Solutions built around performance and reliability.</p>
            </div>

            <div className="card">
              <h3>Project Management</h3>
              <p>Controlled execution from concept to commissioning.</p>
            </div>

            <div className="card">
              <h3>Sustainable Infrastructure</h3>
              <p>Long-term solutions supporting future growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section
        style={{
          background: "#0F172A",
          color: "white",
          padding: "80px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            textAlign: "center",
          }}
        >
          <div>
            <h2>2019</h2>
            <p>Established</p>
          </div>

          <div>
            <h2>4</h2>
            <p>Strategic Business Units</p>
          </div>

          <div>
            <h2>100%</h2>
            <p>Commitment to Quality</p>
          </div>

          <div>
            <h2>24/7</h2>
            <p>Client Support</p>
          </div>
        </div>
      </section>
    </>
  );
}