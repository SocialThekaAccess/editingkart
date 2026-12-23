import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./Cgi.css";
import "./VideoEditing.css"; // same design: theme + LIVE box

const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85&fit=crop&auto=format",
    tag: "Visual Effects",
    caption: "The impossible, made indistinguishable",
  },
  {
    img: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=1600&q=85&fit=crop&auto=format",
    tag: "CGI Compositing",
    caption: "CG seamlessly woven into live action",
  },
  {
    img: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=1600&q=85&fit=crop&auto=format",
    tag: "Environment FX",
    caption: "Virtual worlds built frame by frame",
  },
  {
    img: "https://images.unsplash.com/photo-1640622842935-3e46929d5c28?w=1600&q=85&fit=crop&auto=format",
    tag: "Destruction FX",
    caption: "Explosions, fire, and chaos — safely rendered",
  },
];

const STEPS = [
  { num: "01", title: "Shoot Analysis",     desc: "We study the live footage — tracking markers, camera movement, lighting conditions — before building the CG layer." },
  { num: "02", title: "Match Move & Track", desc: "Camera solve and object tracking to within sub-pixel accuracy. The CG lives exactly where it belongs." },
  { num: "03", title: "CG Build & Light",   desc: "Assets modelled and lit to match the real-world environment. Shadow catchers, ambient occlusion, lens distortion." },
  { num: "04", title: "Composite & Grade",  desc: "CG layered into the plate frame-by-frame. Final colour grade ties everything together." },
];

const FEATURES = [
  { title: "VFX Compositing", desc: "CG elements seamlessly integrated into live-action footage — impossible without the seam showing." },
  { title: "Environment Replacement", desc: "Full sky replacement, set extensions, and virtual backdrops at feature-film quality." },
  { title: "Destruction & FX", desc: "Explosions, crashes, fire, water, structural destruction — all rendered to broadcast spec." },
  { title: "Character & Creature", desc: "Photorealistic CG creatures, digital doubles, and character FX integrated with live talent." },
  { title: "Set Extension", desc: "Extend or replace physical sets digitally. Build environments that don't exist." },
  { title: "De-aging & Beauty FX", desc: "Skin retouching, de-aging, wire removal, and object removal delivered at high resolution." },
];

const TOOLS = ["Nuke", "After Effects", "Cinema 4D", "Houdini", "SideFX Vellum", "Foundry Mari", "Blackmagic Fusion", "PFTrack", "Silhouette FX"];

const STATS = [
  { value: "40+", label: "CGI Projects"   },
  { value: "8K",  label: "Max Resolution" },
  { value: "VFX", label: "Grade Quality"  },
];

const seq = (n) => Array.from({ length: n }, (_, i) => i);
const d = (sec) => ({ animationDelay: `-${sec}s` });

/* 1. Green screen -> final shot wipe */
const Comp = () => (
  <>
    <rect width="240" height="100" fill="#1f9d55" />
    <g className="fx-wipe">
      <rect width="240" height="100" fill="#3b2a63" />
      <circle cx="180" cy="62" r="20" fill="#ffb36b" />
      <path d="M0 72 L50 52 L90 70 L150 46 L240 74 V100 H0 Z" fill="#1b1424" />
    </g>
    <path d="M104 100 V72 Q120 56 136 72 V100 Z" fill="#0d0d12" />
    <circle cx="120" cy="49" r="11" fill="#0d0d12" />
    <rect x="0" y="0" width="2" height="100" fill="#fff" className="fx-line" />
  </>
);

/* 2. Sky replacement: day, sunset, night */
const Sky = () => (
  <>
    <rect width="240" height="100" className="fx-sky" />
    {seq(8).map((i) => <circle key={i} cx={20 + i * 29} cy={10 + ((i * 17) % 30)} r="1.3" fill="#fff" className="fx-star" />)}
    <circle cx="60" cy="30" r="12" fill="#ffe08a" className="fx-sun" />
    <path d="M0 80 L45 45 L80 72 L130 35 L180 76 L210 55 L240 70 V100 H0 Z" fill="#171c26" />
  </>
);

/* 3. Destruction: shards + shockwave */
const Boom = () => (
  <g transform="translate(120 52)">
    <circle r="12" className="fx-ring" />
    {seq(14).map((i) => (
      <g key={i} transform={`rotate(${i * 26})`}>
        <path d="M0 -8 L7 6 L-6 4 Z" fill={i % 2 ? "#ff7a59" : "#e2c46a"} className="fx-shard" style={d(i * 0.02)} />
      </g>
    ))}
    <circle r="7" fill="#fff" className="fv-bolt" />
  </g>
);

/* 4. Creature: wireframe + scan */
const Creature = () => (
  <>
    <g transform="translate(120 50)" fill="none" stroke="#4fd1c5" strokeWidth="1">
      <circle r="38" />
      {seq(5).map((i) => <ellipse key={i} rx="38" ry="38" className="fx-mesh" style={d(i * 0.8)} />)}
      {[-22, 0, 22].map((y) => <ellipse key={y} cy={y} rx={y ? 31 : 38} ry="6" />)}
      <circle cx="-12" cy="-6" r="4" fill="#ff4d4d" stroke="none" className="fv-bolt" />
      <circle cx="12" cy="-6" r="4" fill="#ff4d4d" stroke="none" className="fv-bolt" />
    </g>
    <rect x="50" y="10" width="140" height="2" fill="#e2c46a" className="fx-scan" />
  </>
);

/* 5. Set extension: buildings rise */
const SetExt = () => (
  <>
    {[34, 52, 68, 44, 74, 58, 38].map((h, i) => (
      <rect key={i} x={30 + i * 27} y={78 - h} width="20" height={h} rx="2" fill="none" stroke="#e2c46a" strokeWidth="2" className="fx-rise" style={d(4 - i * 0.2)} />
    ))}
    <path d="M0 78 H240 M120 78 L10 100 M120 78 L65 100 M120 78 V100 M120 78 L175 100 M120 78 L230 100" className="fv-stroke" />
  </>
);

/* 6. De-aging: wrinkles wipe away */
const Age = () => (
  <>
    <circle cx="120" cy="50" r="38" fill="#e8b9a0" />
    <circle cx="107" cy="44" r="3" fill="#2a1d22" />
    <circle cx="133" cy="44" r="3" fill="#2a1d22" />
    <path d="M106 66 Q120 74 134 66" fill="none" stroke="#2a1d22" strokeWidth="2" />
    <path d="M100 24 Q120 18 140 24 M98 31 Q120 25 142 31 M91 48 L100 52 M149 48 L140 52 M98 60 Q103 70 100 76 M142 60 Q137 70 140 76" fill="none" stroke="#7a4a3c" strokeWidth="1.5" className="fx-wrinkle" />
    <rect x="82" y="8" width="2" height="84" fill="#fff" className="fx-age" />
  </>
);

const VISUALS = {
  "VFX Compositing": Comp,
  "Environment Replacement": Sky,
  "Destruction & FX": Boom,
  "Character & Creature": Creature,
  "Set Extension": SetExt,
  "De-aging & Beauty FX": Age,
};

const FX_CSS = `
.fx-wipe { animation: fx-wipe 4s ease-in-out infinite alternate; }
.fx-line { animation: fx-line 4s ease-in-out infinite alternate; }
.fx-sky { animation: fx-sky 8s linear infinite; }
.fx-sun { animation: fx-sun 8s linear infinite; }
.fx-star { animation: fx-star 8s linear infinite; }
.fx-ring { fill: none; stroke: #ffb347; stroke-width: 2; animation: fx-ring 2s ease-out infinite; }
.fx-shard { animation: fx-shard 2s ease-out infinite; }
.fx-mesh { animation: fx-mesh 4s linear infinite; }
.fx-scan { animation: fx-scan 2.4s ease-in-out infinite alternate; }
.fx-rise { transform-box: fill-box; transform-origin: bottom; animation: fx-rise 4s ease-in-out infinite; }
.fx-wrinkle { animation: fx-wipe 3.5s ease-in-out infinite alternate; }
.fx-age { animation: fx-age 3.5s ease-in-out infinite alternate; }
@keyframes fx-wipe { from { clip-path: inset(0 0 0 0); } to { clip-path: inset(0 0 0 100%); } }
@keyframes fx-line { to { transform: translateX(238px); } }
@keyframes fx-sky { 0%, 100% { fill: #6fb6ec; } 33% { fill: #e9795a; } 66% { fill: #151a3a; } }
@keyframes fx-sun { 0%, 100% { transform: translateY(-8px); } 33% { transform: translate(60px, 25px); } 66% { transform: translate(120px, 80px); } }
@keyframes fx-star { 0%, 40%, 90%, 100% { opacity: 0; } 66% { opacity: 1; } }
@keyframes fx-ring { from { transform: scale(0.3); opacity: 1; } to { transform: scale(5); opacity: 0; } }
@keyframes fx-shard { from { transform: translateY(0) rotate(0); opacity: 1; } to { transform: translateY(-62px) rotate(300deg); opacity: 0; } }
@keyframes fx-mesh { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.05); } }
@keyframes fx-scan { to { transform: translateY(78px); } }
@keyframes fx-rise { 0% { transform: scaleY(0); } 35%, 85% { transform: scaleY(1); } 100% { transform: scaleY(0); } }
@keyframes fx-age { to { transform: translateX(76px); } }
`;

export default function Cgi() {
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
        <title>CGI Services - Editing Cart</title>
        <meta name="description" content="Photorealistic CGI and visual effects. Transform impossible ideas into stunning reality with our advanced computer-generated imagery." />
      </Helmet>
      <style>{FX_CSS}</style>
      <div className="sp-wrapper">

      <section className="sp-hero" aria-label="CGI Service">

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
            CGI &amp; Visual<br /><span>Effects</span>
          </h1>
          <p className="sp-hero__sub">
            Photorealistic computer-generated imagery seamlessly composited into live-action footage.
            We make the impossible look like it actually happened.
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
            <h2 className="sp-section-heading">Reality,<br />Extended.</h2>
            <p className="sp-body-text">
              CGI isn't just explosions. It's the subtle set extension nobody notices.
              It's the wire that was never there. It's the product that didn't exist yet
              sitting perfectly in a real environment.
            </p>
            <p className="sp-body-text">
              Our VFX pipeline runs on Nuke and Houdini — the same tools used on feature films.
            </p>
            <div className="sp-section-pills">
              <span className="sp-pill">8K Output</span>
              <span className="sp-pill">VFX Compositing</span>
              <span className="sp-pill">Match Move</span>
            </div>
          </div>

          <ol className="sp-steps" aria-label="CGI production process">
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
          <h2 className="sp-section-heading">Full VFX Production Pipeline</h2>
          <div className="sp-cards-grid">
            {FEATURES.map((f) => {
              const Visual = VISUALS[f.title];
              return (
                <div key={f.title} className="sp-card">
                  <div className="fv-box" aria-hidden="true">
                    <span className="fv-live">LIVE</span>
                    <svg viewBox="0 0 240 100" className="fv-svg"><Visual /></svg>
                  </div>
                  <h3 className="sp-card__title">{f.title}</h3>
                  <p className="sp-card__desc">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sp-tools-section">
        <div className="sp-section-label">Tools We Use</div>
        <h2 className="sp-section-heading">Feature-Film Grade Software</h2>
        <div className="sp-divider" />
        <div className="sp-tools-grid">
          {TOOLS.map((t) => <span key={t} className="sp-tool-pill">{t}</span>)}
        </div>
      </section>

      <section className="sp-cta">
        <div className="sp-cta-inner">
          <div>
            <h2 className="sp-cta__heading">Need something that doesn&apos;t exist?</h2>
            <p className="sp-cta__sub">We build it in CG. Send us your brief and we'll scope the VFX shot list.</p>
          </div>
          <button onClick={() => go("contact")} className="btn-primary">Get a Free Quote</button>
        </div>
      </section>

    </div>
    </>
  );
}