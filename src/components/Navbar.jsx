
import Logo from "./Logo";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header
      style={{
        background: "#0F172A",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 10px rgba(0,0,0,.15)",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "auto",
          padding: "18px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <Link
            to="/"
            style={{
              color: "white",
              fontSize: "1.8rem",
              fontWeight: "bold",
            }}
          >
            <Logo />
          </Link>

          <div
            style={{
              color: "#16A34A",
              fontSize: "0.8rem",
            }}
          >
            Engineering Critical Infrastructure for Africa
          </div>
        </div>

        <nav
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center"
          }}
        >
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/company-profile">Company</Link>
          <Link className="nav-link" to="/business-units">Business Units</Link>
          <Link className="nav-link" to="/services">Services</Link>
          <Link className="nav-link" to="/smart-communities">Smart Communities</Link>
          <Link className="nav-link" to="/projects">Projects</Link>
          <Link className="nav-link" to="/industries">Industries</Link>
          <Link className="nav-link" to="/hse">HSE</Link>
          <Link className="nav-link" to="/careers">Careers</Link>
          <Link className="nav-link" to="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}