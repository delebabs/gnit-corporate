export default function Services() {
  return (
    <>
      {/* PAGE HEADER */}
      <section
        style={{
          background: "#0F172A",
          color: "white",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h1>Services</h1>

          <p>
            Integrated Engineering, Energy, ICT and Security Solutions
          </p>
        </div>
      </section>

      {/* EPC */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Engineering, Procurement & Construction (EPC)</h2>

          <p style={{ lineHeight: "1.8" }}>
            GNIT delivers turnkey EPC solutions covering planning,
            engineering design, procurement, implementation,
            commissioning and project management.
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
            <div className="card">
              Engineering Design
            </div>

            <div className="card">
              Procurement Services
            </div>

            <div className="card">
              Construction Management
            </div>

            <div className="card">
              Project Delivery
            </div>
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
          <h2>Renewable Energy Solutions</h2>

          <p style={{ lineHeight: "1.8" }}>
            Design, supply and installation of renewable energy
            infrastructure for residential, commercial and industrial
            applications.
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
            <div className="card">Solar PV Systems</div>

            <div className="card">Battery Energy Storage</div>

            <div className="card">Hybrid Power Systems</div>

            <div className="card">Wind Energy Solutions</div>
          </div>
        </div>
      </section>

      {/* ICT */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>ICT Infrastructure</h2>

          <p style={{ lineHeight: "1.8" }}>
            Enterprise-class networking, connectivity and digital
            infrastructure solutions.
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
            <div className="card">
              Fiber Optic Infrastructure
            </div>

            <div className="card">
              Enterprise Networking
            </div>

            <div className="card">
              Data Centres
            </div>

            <div className="card">
              Cybersecurity Solutions
            </div>

            <div className="card">
              Unified Communications
            </div>

            <div className="card">
              Systems Integration
            </div>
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
          <h2>Security Systems</h2>

          <p style={{ lineHeight: "1.8" }}>
            Integrated security solutions designed to protect people,
            facilities and critical assets.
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
            <div className="card">
              CCTV Surveillance
            </div>

            <div className="card">
              Access Control Systems
            </div>

            <div className="card">
              Intrusion Detection
            </div>

            <div className="card">
              Perimeter Security
            </div>

            <div className="card">
              Command & Control Centres
            </div>

            <div className="card">
              Security Integration
            </div>
          </div>
        </div>
      </section>

      {/* CONSULTANCY */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Consultancy Services</h2>

          <p style={{ lineHeight: "1.8" }}>
            Strategic advisory and technical consultancy supporting
            project planning, technology adoption and infrastructure
            development.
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
            <div className="card">
              Feasibility Studies
            </div>

            <div className="card">
              Infrastructure Planning
            </div>

            <div className="card">
              Technology Advisory
            </div>

            <div className="card">
              Project Management
            </div>
          </div>
        </div>
      </section>
    </>
  );
}