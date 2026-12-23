import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Intro        from "./components/Intro";
import Navbar       from "./components/Navbar";
import Footer       from "./components/Footer";
import Home         from "./pages/Home";
import AboutPage    from "./pages/AboutPage";
import ContactUs    from "./pages/ContactUs";
import VideoEditing from "./pages/Services/VideoEditing";
import ThreeD       from "./pages/Services/3D";
import Cgi          from "./pages/Services/Cgi";
import ScrollToTop  from "./components/ScrollToTop";

export default function App() {
  /* introDone flips true once on first load, never resets */
  const [introDone, setIntroDone] = useState(false);
  const location = useLocation();

  // Determine current page from URL
  const getCurrentPage = () => {
    const path = location.pathname;
    if (path === "/" || path === "/home") return "home";
    if (path === "/about") return "about";
    if (path === "/contact") return "contact";
    if (path === "/services/video-editing") return "video";
    if (path === "/services/3d") return "3d";
    if (path === "/services/cgi") return "cgi";
    return "home";
  };

  return (
    <div
      style={{
        background:  "#0A0A0A",
        color:       "#F0EDE8",
        minHeight:   "100vh",
        width:       "100%",
        overflowX:   "hidden",
        overflow:    introDone ? "auto" : "hidden",
      }}
    >
      {/* Intro overlay — shown only once on first load */}
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}

      {/* Main site — fades in after intro */}
      <div
        style={{
          opacity:       introDone ? 1 : 0,
          transition:    "opacity 0.6s ease",
          pointerEvents: introDone ? "auto" : "none",
        }}
      >
        <Navbar currentPage={getCurrentPage()} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/services/video-editing" element={<VideoEditing />} />
          <Route path="/services/3d" element={<ThreeD />} />
          <Route path="/services/cgi" element={<Cgi />} />
        </Routes>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
