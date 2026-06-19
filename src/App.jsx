import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import CompanyProfile from "./pages/CompanyProfile";
import BusinessUnits from "./pages/BusinessUnits";
import Services from "./pages/Services";
import Industries from "./pages/Industries";
import SmartCommunities from "./pages/SmartCommunities";
import Projects from "./pages/Projects";
import HSE from "./pages/HSE";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/company-profile" element={<CompanyProfile />} />
        <Route path="/business-units" element={<BusinessUnits />} />
        <Route path="/services" element={<Services />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/smart-communities" element={<SmartCommunities />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/hse" element={<HSE />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
  <a
    href="https://wa.me/2348059991118"
    target="_blank"
    rel="noreferrer"
    style={{
      position: "fixed",
      right: "20px",
      bottom: "20px",
      background: "#25D366",
      color: "white",
      padding: "15px 20px",
      borderRadius: "50px",
      textDecoration: "none",
      fontWeight: "bold",
      zIndex: 9999,
  }}
>
  WhatsApp
</a>
    </BrowserRouter>
  );
}

export default App;