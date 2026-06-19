export default function CompanyProfile() {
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
          <h1>Company Profile</h1>
          <p>
            Building Sustainable Infrastructure for a Connected Future
          </p>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Company Overview</h2>

          <p style={{ lineHeight: "1.8" }}>
            GNIT LTD is a multidisciplinary Engineering, Procurement and
            Construction (EPC) company established in 2019 with its headquartered
            in Abuja, Nigeria.
          </p>

          <p style={{ lineHeight: "1.8" }}>
            The company delivers integrated solutions across Energy,
            ICT Infrastructure, Security Systems and Engineering Services,
            supporting both public and private sector organizations.
          </p>

          <p style={{ lineHeight: "1.8" }}>
            GNIT combines engineering expertise, technology innovation
            and project delivery excellence to develop sustainable
            infrastructure solutions that create long-term value.
          </p>
        </div>
      </section>

      {/* VISION & MISSION */}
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
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
          }}
        >
          <div className="card">
            <h2>Vision</h2>

            <p>
              To become a leading African provider of engineering,
              technology, energy and infrastructure solutions.
            </p>
          </div>

          <div className="card">
            <h2>Mission</h2>

            <p>
              To deliver safe, reliable and innovative solutions that
              strengthen infrastructure and support sustainable development.
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Core Values</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(220px,1fr))",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            <div className="card">
              <h3>Integrity</h3>
              <p>We conduct business ethically and responsibly.</p>
            </div>

            <div className="card">
              <h3>Excellence</h3>
              <p>We pursue quality in everything we do.</p>
            </div>

            <div className="card">
              <h3>Innovation</h3>
              <p>We embrace technology and continuous improvement.</p>
            </div>

            <div className="card">
              <h3>Safety</h3>
              <p>People and safety remain our highest priority.</p>
            </div>

            <div className="card">
              <h3>Sustainability</h3>
              <p>We build solutions that stand the test of time.</p>
            </div>

            <div className="card">
              <h3>Customer Focus</h3>
              <p>Our clients remain central to our success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS REGISTRATION */}
      <section
        style={{
          background: "#0F172A",
          color: "white",
          padding: "80px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "auto" }}>
          <h2>Corporate Information</h2>

          <div
            style={{
              marginTop: "30px",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "20px",
            }}
          >
            <div className="card">
              <h3>Company Name</h3>
              <p>GNIT LTD</p>
            </div>

            <div className="card">
              <h3>RC Number</h3>
              <p>1551039</p>
            </div>

            <div className="card">
              <h3>Established</h3>
              <p>2019</p>
            </div>

            <div className="card">
              <h3>Head Office</h3>
              <p>Abuja, Nigeria</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}