export default function SmartCommunities() {
  return (
    <>
      <section
        style={{
          background: "#0F172A",
          color: "white",
          padding: "100px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h1>GNIT Smart Communities™</h1>

          <p>
            Integrated Energy, Connectivity, Security and Smart
            Infrastructure Solutions for Modern Estates,
            Institutions and Commercial Developments.
          </p>
        </div>
      </section>

      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Integrated Infrastructure Platform</h2>

          <p>
            GNIT Smart Communities™ combines renewable energy,
            fiber optic connectivity, enterprise networking,
            security systems and centralized management into
            a single infrastructure platform.
          </p>
        </div>
      </section>

      <section
        style={{
          background: "#F8FAFC",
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
          }}
        >
          <div className="card">
            <h3>Renewable Energy</h3>
            <p>
              Solar PV, Battery Storage and Hybrid Power Systems.
            </p>
          </div>

          <div className="card">
            <h3>Fiber Connectivity</h3>
            <p>
              Fiber Backbone, GPON and Enterprise Networking.
            </p>
          </div>

          <div className="card">
            <h3>Integrated Security</h3>
            <p>
              CCTV, Access Control and Perimeter Protection.
            </p>
          </div>

          <div className="card">
            <h3>Smart Services</h3>
            <p>
              Smart Metering, Monitoring and Estate Management.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}