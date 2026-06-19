export default function BusinessUnits() {
  return (
    <>
      {/* HEADER */}
      <section
        style={{
          background: "#0F172A",
          color: "white",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h1>Strategic Business Units</h1>

          <p>
            Specialized divisions delivering integrated infrastructure
            solutions across multiple sectors.
          </p>
        </div>
      </section>

      {/* EPC */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <div className="card">
            <h2>GNIT EPC & Infrastructure</h2>

            <p style={{ lineHeight: "1.8" }}>
              Delivering engineering, procurement and construction
              services for infrastructure development projects.
            </p>

            <ul>
              <li>Engineering Design</li>
              <li>Project Management</li>
              <li>Construction Supervision</li>
              <li>Infrastructure Development</li>
              <li>Technical Consultancy</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ENERGY */}
      <section
        style={{
          background: "#F8FAFC",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <div className="card">
            <h2>GNIT Energy</h2>

            <p style={{ lineHeight: "1.8" }}>
              Renewable and sustainable energy solutions supporting
              reliable power generation and energy independence.
            </p>

            <ul>
              <li>Solar PV Systems</li>
              <li>Battery Storage Systems</li>
              <li>Hybrid Power Solutions</li>
              <li>Wind Energy Systems</li>
              <li>Operations & Maintenance</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ICT */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <div className="card">
            <h2>GNIT ICT</h2>

            <p style={{ lineHeight: "1.8" }}>
              Enterprise technology infrastructure enabling secure,
              connected and scalable digital operations.
            </p>

            <ul>
              <li>Fiber Optic Networks</li>
              <li>Enterprise Networking</li>
              <li>Cybersecurity</li>
              <li>Data Centres</li>
              <li>Cloud Integration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECURITY */}
      <section
        style={{
          background: "#F8FAFC",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <div className="card">
            <h2>GNIT Security</h2>

            <p style={{ lineHeight: "1.8" }}>
              Integrated electronic security systems protecting
              facilities, personnel and critical infrastructure.
            </p>

            <ul>
              <li>CCTV Surveillance</li>
              <li>Access Control</li>
              <li>Intrusion Detection</li>
              <li>Perimeter Protection</li>
              <li>Security Integration Platforms</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FLAGSHIP */}
      <section
        style={{
          background: "#16A34A",
          color: "white",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Integrated Delivery Model</h2>

          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.8",
              maxWidth: "900px",
            }}
          >
            GNIT's greatest strength is the ability to combine EPC,
            Energy, ICT and Security capabilities into a single
            project delivery framework, reducing project risk,
            improving coordination and delivering greater value
            to clients.
          </p>
        </div>
      </section>
    </>
  );
}