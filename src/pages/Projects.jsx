export default function Projects() {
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
          <h1>Projects & Capabilities</h1>

          <p>
            Delivering infrastructure solutions across multiple sectors.
          </p>
        </div>
      </section>

      <section style={{ padding: "80px 40px" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(300px,1fr))",
            gap: "20px",
          }}
        >
          <div className="card">
            <h3>Renewable Energy</h3>
            <p>
              Solar PV, hybrid energy systems and battery storage.
            </p>
          </div>

          <div className="card">
            <h3>ICT Infrastructure</h3>
            <p>
              Enterprise networking, fibre optics and data centres.
            </p>
          </div>

          <div className="card">
            <h3>Security Systems</h3>
            <p>
              CCTV, access control and integrated monitoring.
            </p>
          </div>

          <div className="card">
            <h3>EPC Services</h3>
            <p>
              Engineering, procurement and construction management.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}