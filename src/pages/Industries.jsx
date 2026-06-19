export default function Industries() {
  const industries = [
    "Government",
    "Education",
    "Healthcare",
    "Telecommunications",
    "Commercial Real Estate",
    "Manufacturing",
    "Agriculture",
    "Hospitality",
    "Financial Services",
  ];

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
          <h1>Industries We Serve</h1>

          <p>
            Supporting critical sectors through engineering and
            technology-driven infrastructure solutions.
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
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          {industries.map((industry) => (
            <div key={industry} className="card">
              <h3>{industry}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}