import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./3D.css";

const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&q=85&fit=crop&auto=format",
    tag: "3D Animation",
    caption: "Motion brought to life in three dimensions",
  },
  {
    img: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1600&q=85&fit=crop&auto=format",
    tag: "Product Renders",
    caption: "Photorealistic visualisation at 4K",
  },
  {
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1600&q=85&fit=crop&auto=format",
    tag: "Motion Graphics",
    caption: "Dynamic titles & brand identity in motion",
  },
  {
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=85&fit=crop&auto=format",
    tag: "Architectural Viz",
    caption: "Spaces that don't exist yet, rendered today",
  },
];

const STEPS = [
  { num: "01", title: "Concept & Brief",     desc: "We align on style, mood board, references, and technical requirements before opening any 3D software." },
  { num: "02", title: "Modelling & Rigging", desc: "Geometry built to spec — hard-surface, organic, or product. Rigs prepared for animation if needed." },
  { num: "03", title: "Animation & VFX",     desc: "Keyframe or procedural animation. Particle systems, simulations, motion-graphics integration." },
  { num: "04", title: "Render & Composite",  desc: "High-fidelity renders in cycles or Redshift. Final composite in After Effects, delivered frame-perfect." },
];

const FEATURES = [
  { icon: "🧊", title: "3D Modelling",         desc: "Precise hard-surface and organic models built for film, product visualization, or game pipelines." },
  { icon: "🎬", title: "Motion Graphics",       desc: "Logo animations, title sequences, lower-thirds — all driven by your brand identity." },
  { icon: "💡", title: "Lighting & Shading",    desc: "HDRI and studio lighting setups. PBR materials that match real-world surfaces." },
  { icon: "🌀", title: "Particle & Simulation", desc: "Fluid, smoke, fire, cloth simulations that integrate seamlessly with live footage." },
  { icon: "🖥️", title: "Product Visualization", desc: "360° product renders for e-commerce, launch videos, and interactive presentations." },
  { icon: "📐", title: "Architectural Viz",     desc: "Interior and exterior walk-throughs. Photorealistic renders for real estate and design." },
];

const TOOLS = [
  { short: "C4D", name: "Cinema 4D",         use: "Animation & motion design", color: "#5aa9ff" },
  { short: "Bl",  name: "Blender",           use: "Modelling & animation",     color: "#ff9a3d" },
  { short: "3ds", name: "3ds Max",           use: "Architectural modelling",   color: "#35c4b5" },
  { short: "Ae",  name: "After Effects",     use: "Compositing & titles",      color: "#a99bff" },
  { short: "Rs",  name: "Redshift",          use: "Fast GPU rendering",        color: "#ff5c5c" },
  { short: "Oc",  name: "Octane Render",     use: "Photoreal rendering",       color: "#c9a84c" },
  { short: "Zb",  name: "ZBrush",            use: "Digital sculpting",         color: "#e07a5f" },
  { short: "Sp",  name: "Substance Painter", use: "Textures & materials",      color: "#6fcf6a" },
  { short: "Hd",  name: "Houdini",           use: "Simulations & FX",          color: "#ff7a2f" },
];

const STATS = [
  { value: "60+",  label: "3D Projects" },
  { value: "4K",   label: "Render Output" },
  { value: "360°", label: "Product Viz" },
];

/* ══════════ Feature card animations (SVG) ══════════ */

/* Ghoomta cube: har frame ke points pehle se calculate */
const cubePath = (angle) => {
  const points = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([x, y, z]) => {
    const rx = x * Math.cos(angle) - z * Math.sin(angle);
    const rz = x * Math.sin(angle) + z * Math.cos(angle);
    return `${(120 + rx * 26).toFixed(1)} ${(50 + y * 24 + rz * 9).toFixed(1)}`;
  });
  const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return edges.map(([a, b]) => `M${points[a]} L${points[b]}`).join(" ");
};
const CUBE_FRAMES = Array.from({ length: 25 }, (_, i) => cubePath((i / 24) * (Math.PI / 2) + 0.3));

const delay = (s) => ({ animationDelay: `-${s}s` });

const Modelling = () => (
  <>
    {[72, 82, 92].map((y) => <line key={y} x1="30" y1={y} x2="210" y2={y} className="d3-grid" />)}
    <path d={CUBE_FRAMES[0]} className="d3-line">
      <animate attributeName="d" values={CUBE_FRAMES.join(";")} dur="3s" repeatCount="indefinite" />
    </path>
  </>
);

const Motion = () => (
  <>
    <circle cx="60" cy="40" r="14" fill="#ff7a59" className="d3-bounce" />
    <rect x="106" y="26" width="28" height="28" rx="4" fill="#c9a84c" className="d3-turn" />
    <path d="M180 24 L198 54 H162 Z" fill="#4fd1c5" className="d3-pop" />
    <line x1="24" y1="82" x2="216" y2="82" className="d3-grid" />
    {[50, 90, 140, 190].map((x) => <rect key={x} x={x - 3} y="79" width="6" height="6" fill="#e2c46a" transform={`rotate(45 ${x} 82)`} />)}
    <line x1="24" y1="72" x2="24" y2="92" className="d3-playhead" />
  </>
);

const Lighting = () => (
  <>
    <defs>
      <radialGradient id="d3-shade" cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#fff6d8" />
        <stop offset="0.35" stopColor="#c9a84c" />
        <stop offset="1" stopColor="#1c1608" />
        <animate attributeName="cx" values="0.25;0.75;0.25" dur="4s" repeatCount="indefinite" />
      </radialGradient>
    </defs>
    <ellipse cx="120" cy="87" rx="34" ry="6" fill="#000">
      <animate attributeName="cx" values="138;102;138" dur="4s" repeatCount="indefinite" />
    </ellipse>
    <circle cx="120" cy="52" r="32" fill="url(#d3-shade)" />
    <circle cy="18" r="6" fill="#fff6d8" className="d3-blink">
      <animate attributeName="cx" values="60;180;60" dur="4s" repeatCount="indefinite" />
    </circle>
  </>
);

const Particles = () => (
  <>
    {Array.from({ length: 28 }, (_, i) => (
      <circle
        key={i}
        cx={120 + ((i * 37) % 70) - 35}
        cy="86"
        r={2 + (i % 4)}
        fill={["#ff7a59", "#c9a84c", "#e2c46a", "#4fd1c5"][i % 4]}
        className="d3-particle"
        style={{ "--x": `${((i * 53) % 90) - 45}px`, ...delay((i * 0.29) % 2.4) }}
      />
    ))}
    <ellipse cx="120" cy="90" rx="42" ry="5" className="d3-line" />
  </>
);

/* Smartwatch: podium par dheere ghoomti hui */
const Product = () => (
  <>
    <ellipse cx="120" cy="88" rx="58" ry="8" fill="#24262c" stroke="rgba(226,196,106,0.6)" />
    <ellipse cx="120" cy="50" rx="66" ry="15" className="d3-orbit" />
    <g className="d3-float">
      <g className="d3-swivel">
        <rect x="107" y="6" width="26" height="24" rx="6" fill="#3b3d45" />
        <rect x="107" y="60" width="26" height="24" rx="6" fill="#3b3d45" />
        <rect x="94" y="20" width="52" height="50" rx="15" fill="#c9a84c" />
        <rect x="146" y="36" width="5" height="14" rx="2" fill="#e2c46a" />
        <rect x="99" y="25" width="42" height="40" rx="11" fill="#08090b" />
        <circle cx="120" cy="45" r="15" fill="none" stroke="#4fd1c5" strokeWidth="3" strokeLinecap="round" strokeDasharray="94.2" className="d3-ring" transform="rotate(-90 120 45)" />
        <text x="120" y="49" className="d3-time">10:10</text>
      </g>
    </g>
    <circle r="3.5" fill="#ff4d4d">
      <animateMotion dur="4s" repeatCount="indefinite" path="M186 50 A66 15 0 1 1 54 50 A66 15 0 1 1 186 50" />
    </circle>
    <text x="210" y="84" className="d3-label">360°</text>
  </>
);

const Architecture = () => (
  <>
    <circle cx="200" cy="24" r="9" fill="#e2c46a" className="d3-blink" />
    {[[40, 44], [78, 68], [116, 52], [154, 76]].map(([x, h], i) => (
      <g key={x} className="d3-rise" style={delay(i * 0.25)}>
        <rect x={x} y={90 - h} width="32" height={h} className="d3-building" />
        {Array.from({ length: Math.floor((h - 8) / 12) * 2 }, (_, w) => (
          <rect key={w} x={x + 7 + (w % 2) * 12} y={90 - h + 7 + Math.floor(w / 2) * 12} width="6" height="6" fill="#e2c46a" className="d3-blink" style={delay((w * 0.4 + i) % 1.6)} />
        ))}
      </g>
    ))}
    <line x1="24" y1="90" x2="216" y2="90" className="d3-line" />
  </>
);

const VISUALS = {
  "3D Modelling": Modelling,
  "Motion Graphics": Motion,
  "Lighting & Shading": Lighting,
  "Particle & Simulation": Particles,
  "Product Visualization": Product,
  "Architectural Viz": Architecture,
};

function FeatureVisual({ name }) {
  const Visual = VISUALS[name];
  if (!Visual) return null;
  return (
    <div className="d3-box" aria-hidden="true">
      <span className="d3-live">LIVE</span>
      <svg viewBox="0 0 240 100" className="d3-svg">
        <Visual />
      </svg>
    </div>
  );
}

export default function ThreeD() {
  const navigate = useNavigate();
  
  const go = (id) => {
    navigate("/");
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  const [current,   setCurrent]   = useState(0);
  const [prev,      setPrev]      = useState(null);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    if (animating || idx === current) return;
    setPrev(current);
    setCurrent(idx);
    setAnimating(true);
    setTimeout(() => { setPrev(null); setAnimating(false); }, 1000);
  };

  const next = () => goTo((current + 1) % SLIDES.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [current, animating]);

  return (
    <>
      <Helmet>
        <title>3D Animation Services - Editing Cart</title>
        <meta name="description" content="Professional 3D animation, motion graphics, and product visualization. Bring depth and dimension to your creative projects." />
      </Helmet>
      <div className="sp-wrapper">

      <section className="sp-hero" aria-label="3D Service">

        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`sp-slide ${i === current ? "sp-slide--active" : ""} ${i === prev ? "sp-slide--prev" : ""}`}
            style={{ backgroundImage: `url(${slide.img})` }}
            aria-hidden={i !== current}
          />
        ))}

        <div className="sp-hero__overlay" />
        <div className="sp-hero__bottom-fade" />

        <div className="sp-hero__slide-tag" key={current}>
          <span className="sp-hero__slide-tag-dot" />
          {SLIDES[current].tag}
        </div>

        <div className="sp-hero__content">
          <div className="sp-hero__eyebrow">
            <span className="sp-hero__eyebrow-line" />
            <span className="sp-hero__eyebrow-text">Our Services</span>
          </div>
          <h1 className="sp-hero__title">
            3D Motion<br /><span>&amp; Animation</span>
          </h1>
          <p className="sp-hero__sub">
            From product visualization to full CGI sequences — we build, rig, animate,
            and render 3D worlds that are indistinguishable from reality.
          </p>
          <div className="sp-hero__ctas">
            <button onClick={() => go("contact")} className="btn-primary">Start a Project</button>
            <button onClick={() => go("work")}    className="btn-ghost">View Work</button>
          </div>
        </div>

        <div className="sp-hero__slider-bar">
          <p className="sp-hero__caption" key={`cap-${current}`}>
            {SLIDES[current].caption}
          </p>
          <div className="sp-hero__slider-right">
            <div className="sp-hero__dots">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`sp-hero__dot ${i === current ? "sp-hero__dot--active" : ""}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <span className="sp-hero__counter">
              {String(current + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="sp-hero__stats">
          {STATS.map((s) => (
            <div key={s.label} className="sp-hero__stat">
              <span className="sp-hero__stat-value">{s.value}</span>
              <span className="sp-hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="sp-hero__progress">
          <div className="sp-hero__progress-fill" key={`prog-${current}`} />
        </div>
      </section>

      {/* ── What we do ── */}
      <section className="sp-section">
        <div className="sp-section-top">
          <div className="sp-section-left">
            <div className="sp-section-label">What We Do</div>
            <h2 className="sp-section-heading">Depth<br />Without Limits</h2>
            <p className="sp-body-text">
              Our 3D pipeline is built for commercial production. Whether you need a product
              launch video, an architectural walkthrough, or a full CGI title sequence —
              we deliver at broadcast quality.
            </p>
            <p className="sp-body-text">
              Cinema 4D, Blender, and Houdini depending on the job. Every project rendered
              at 4K minimum with photorealistic materials.
            </p>
            <div className="sp-section-pills">
              <span className="sp-pill">4K Renders</span>
              <span className="sp-pill">Motion Graphics</span>
              <span className="sp-pill">Product Viz</span>
            </div>
          </div>

          <ol className="sp-steps" aria-label="3D production process">
            {STEPS.map((s) => (
              <li key={s.num} className="sp-step">
                <span className="sp-step__num">{s.num}</span>
                <div className="sp-step__body">
                  <h3 className="sp-step__title">{s.title}</h3>
                  <p className="sp-step__desc">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sp-cards-section">
        <div className="sp-cards-inner">
          <div className="sp-section-label">What's Included</div>
          <h2 className="sp-section-heading">Full 3D Production Suite</h2>
          <div className="sp-cards-grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="sp-card">
                <FeatureVisual name={f.title} />
                <h3 className="sp-card__title">{f.title}</h3>
                <p className="sp-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-tools-section">
        <div className="sp-section-label">Tools We Use</div>
        <h2 className="sp-section-heading">Industry-Standard 3D Pipeline</h2>
        <div className="sp-divider" />
        <div className="d3-tools">
          {TOOLS.map((t, i) => (
            <div key={t.name} className="d3-tool" style={{ "--c": t.color, "--d": `${i * 0.25}s` }}>
              <span className="d3-tool__icon">{t.short}</span>
              <div>
                <h3 className="d3-tool__name">{t.name}</h3>
                <p className="d3-tool__use">{t.use}</p>
              </div>
              <span className="d3-tool__bar" />
            </div>
          ))}
        </div>
      </section>

      <section className="sp-cta">
        <div className="sp-cta-inner">
          <div>
            <h2 className="sp-cta__heading">Have a 3D project in mind?</h2>
            <p className="sp-cta__sub">Tell us your concept and we'll scope it out. Quote delivered in 24 hours.</p>
          </div>
          <button onClick={() => go("contact")} className="btn-primary">Get a Free Quote</button>
        </div>
      </section>

    </div>
    </>
  );
}