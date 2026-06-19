export default function Contact() {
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
          <h1>Contact Us</h1>

          <p>
            Speak with our engineering and infrastructure specialists.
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
              "1fr 1fr",
            gap: "40px",
          }}
        >
          <div>
            <h2>Contact Information</h2>
            <h3>Business Enquiries</h3>
<p>info@gnit-ltd.com</p>

<h3>WhatsApp</h3>
<p>+234 805 999 1118</p>

            <div className="card">
              <h3>Head Office</h3>
              <p>Abuja, Nigeria</p>

              <h3>Email</h3>
              <p>info@gnit-ltd.com</p>

              <h3>Phone / WhatsApp</h3>
              <p>+234 805 999 1118</p>

              <h3>Company Registration</h3>
              <p>RC 1551039</p>
            </div>
          </div>

          <div>
            <h2>Send Us A Message</h2>

            <div className="card">
              <form>
                <input
                  type="text"
                  placeholder="Full Name"
                  style={inputStyle}
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  style={inputStyle}
                />

                <input
                  type="text"
                  placeholder="Company"
                  style={inputStyle}
                />

                <textarea
                  placeholder="Your Message"
                  rows="6"
                  style={inputStyle}
                />

                <button
                  style={{
                    background: "#16A34A",
                    color: "white",
                    border: "none",
                    padding: "15px 25px",
                    borderRadius: "6px",
                  }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "1px solid #CBD5E1",
  borderRadius: "6px",
};