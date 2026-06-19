export default function Careers() {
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
          <h1>Careers</h1>

          <p>
            Join a team committed to engineering excellence,
            innovation and infrastructure development.
          </p>
        </div>
      </section>

      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Why Work With GNIT?</h2>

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
              <h3>Professional Growth</h3>
              <p>
                Opportunities to develop technical and leadership skills.
              </p>
            </div>

            <div className="card">
              <h3>Innovation</h3>
              <p>
                Work on projects shaping Africa's infrastructure future.
              </p>
            </div>

            <div className="card">
              <h3>Team Culture</h3>
              <p>
                Collaborative and performance-driven environment.
              </p>
            </div>
          </div>

          <div
            className="card"
            style={{
              marginTop: "40px",
            }}
          >
            <h2>Submit Your CV</h2>

            <p>
              Interested candidates may submit their CV and
              supporting documents for future opportunities.
            </p>

            <p>
              Email:
              <strong> careers@gnit-ltd.com</strong>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}