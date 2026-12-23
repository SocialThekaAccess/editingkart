import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./VideoEditing.css";

/* ── Hero background slides ── */
const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1600&q=85&fit=crop&auto=format",
    tag: "Film Production",
    caption: "Cinematic storytelling at every frame",
  },
  {
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1600&q=85&fit=crop&auto=format",
    tag: "Color Grading",
    caption: "Every scene, perfectly graded",
  },
  {
    img: "https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?w=1600&q=85&fit=crop&auto=format",
    tag: "Post Production",
    caption: "From raw footage to final cut",
  },
  {
    img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600&q=85&fit=crop&auto=format",
    tag: "Brand Films",
    caption: "Stories that move your audience",
  },
];

const STEPS = [
  { num: "01", title: "Footage Review",     desc: "We go through all raw files, log selects, and map out a story structure before touching the timeline." },
  { num: "02", title: "Rough Cut",          desc: "A full assembly edit is delivered within 48 hours — pacing, sequence, and narrative locked." },
  { num: "03", title: "Color & Audio",      desc: "Every clip gets graded to a consistent look. Dialogue is cleaned, music is mixed, SFX placed." },
  { num: "04", title: "Revisions & Export", desc: "Up to 3 revision rounds. Final delivery in your required format — 4K, compressed web, vertical crop." },
];

const FEATURES = [
  { icon: "✂️", title: "Precision Cutting",    desc: "Every edit is intentional. We cut for emotion first, pacing second." },
  { icon: "🎨", title: "Color Grading",         desc: "Cinematic LUTs, scene-by-scene grading, consistent look across the full timeline." },
  { icon: "🎵", title: "Sound Design",          desc: "Score selection, dialogue clean-up, SFX placement, final mix for any platform." },
  { icon: "📱", title: "Multi-Format Delivery", desc: "16:9, 9:16, 1:1 — every aspect ratio cut and exported, ready for any channel." },
  { icon: "⚡", title: "Fast Turnaround",        desc: "Rough cut in 48h. Most projects delivered within 5–7 business days." },
  { icon: "🔄", title: "Unlimited Revisions",   desc: "We iterate until you're 100% satisfied. No hidden revision charges." },
];

const TOOLS = ["Adobe Premiere Pro", "DaVinci Resolve", "Adobe After Effects", "Adobe Audition", "Frame.io", "Final Cut Pro X", "Red Giant", "Neat Video"];

const STATS = [
  { value: "150+", label: "Videos Delivered" },
  { value: "48h",  label: "First Cut" },
  { value: "100%", label: "Satisfaction" },
];

/* Negative delay: animation page load se hi chalti dikhe */
const d = (seconds) => ({ animationDelay: `-${seconds}s` });

const BARS = Array.from({ length: 18 }, (_, i) => i);
const FRAMES = Array.from({ length: 12 }, (_, i) => i);

/* ── 1. Precision Cutting: chalti film strip + kainchi ── */
const Cutting = () => (
  <>
    <g className="fv-film">
      {FRAMES.map((i) => (
        <g key={i} transform={`translate(${i * 40} 0)`}>
          <rect x="2" y="34" width="36" height="42" rx="3" className="fv-frame" />
          <rect x="8" y="39" width="8" height="4" className="fv-hole" />
          <rect x="24" y="39" width="8" height="4" className="fv-hole" />
          <rect x="8" y="67" width="8" height="4" className="fv-hole" />
          <rect x="24" y="67" width="8" height="4" className="fv-hole" />
        </g>
      ))}
    </g>
    <line x1="120" y1="28" x2="120" y2="92" className="fv-cutline" />
    <g transform="translate(120 20)">
      <g className="fv-blade-a">
        <path d="M0 0 L5 26" className="fv-stroke" />
        <circle cx="-3" cy="-9" r="6" className="fv-stroke" />
      </g>
      <g className="fv-blade-b">
        <path d="M0 0 L-5 26" className="fv-stroke" />
        <circle cx="3" cy="-9" r="6" className="fv-stroke" />
      </g>
    </g>
  </>
);

/* ── 2. Color Grading: ghoomte color wheels ── */
const Grading = () => (
  <>
    {[
      ["#4fd1c5", 52],
      ["#c9a84c", 120],
      ["#ff7a59", 188],
    ].map(([color, x], i) => (
      <g key={x} transform={`translate(${x} 45)`}>
        <circle r="26" className="fv-ring" />
        <circle r="26" stroke={color} strokeDasharray="70 94" className="fv-arc fv-spin" style={d(i * 1.3)} />
        <g className="fv-wander" style={d(i * 0.9)}>
          <circle r="5" fill={color} />
        </g>
        <rect x="-26" y="36" width="52" height="4" rx="2" className="fv-track" />
        <rect x="-26" y="36" width="52" height="4" rx="2" fill={color} className="fv-level" style={d(i * 0.7)} />
      </g>
    ))}
  </>
);

/* ── 3. Sound Design: DJ disc + live beats ── */
const Sound = () => (
  <>
    <g transform="translate(46 55)">
      <g className="fv-spin">
        <circle r="30" className="fv-disc" />
        <circle r="22" className="fv-groove" />
        <circle r="15" className="fv-groove" />
        <circle r="8" fill="#c9a84c" />
        <path d="M0 -27 A27 27 0 0 1 23 -14" className="fv-shine" />
      </g>
      <circle r="2" fill="#101114" />
    </g>
    {BARS.map((i) => (
      <rect
        key={i}
        x={92 + i * 8}
        y="22"
        width="5"
        height="66"
        rx="2"
        className="fv-bar"
        style={{ ...d((i * 0.37) % 1.4), animationDuration: `${0.6 + (i % 5) * 0.14}s` }}
      />
    ))}
  </>
);

/* ── 4. Multi-Format: 16:9, 9:16, 1:1 ── */
const Formats = () => (
  <>
    {[
      ["16:9", 64, 27, 112, 63],
      ["9:16", 100, 18, 40, 71],
      ["1:1", 86, 22, 68, 68],
    ].map(([label, x, y, w, h], i) => (
      <g key={label} className="fv-format" style={d(6 - i * 2)}>
        <rect x={x} y={y} width={w} height={h} rx="6" className="fv-screen" />
        <path d="M113 48 L131 58 L113 68 Z" fill="#c9a84c" />
        <text x="214" y="62" className="fv-text">{label}</text>
      </g>
    ))}
  </>
);

/* ── 5. Fast Turnaround: bijli + render bar ── */
const Fast = () => (
  <>
    {[30, 46, 62].map((y, i) => (
      <line key={y} x1="24" y1={y} x2="78" y2={y} className="fv-speed" style={d(i * 0.3)} />
    ))}
    <path d="M126 14 L102 52 H118 L112 80 L140 40 H123 Z" className="fv-bolt" />
    <text x="190" y="54" className="fv-big">48H</text>
    <rect x="24" y="88" width="192" height="5" rx="2.5" className="fv-track" />
    <rect x="24" y="88" width="192" height="5" rx="2.5" fill="#c9a84c" className="fv-load" />
  </>
);

/* ── 6. Unlimited Revisions: loop + versions ── */
const Revisions = () => (
  <>
    <g transform="translate(76 55)">
      <g className="fv-spin">
        <path d="M-28 -8 A29 29 0 0 1 24 -16 M24 -30 V-16 H10" className="fv-stroke" />
        <path d="M28 8 A29 29 0 0 1 -24 16 M-24 30 V16 H-10" className="fv-stroke" />
      </g>
    </g>
    {["V1", "V2", "V3"].map((v, i) => (
      <g key={v} className="fv-format" style={d(6 - i * 2)}>
        <text x="164" y="66" className="fv-big">{v}</text>
      </g>
    ))}
  </>
);

const VISUALS = {
  "Precision Cutting": Cutting,
  "Color Grading": Grading,
  "Sound Design": Sound,
  "Multi-Format Delivery": Formats,
  "Fast Turnaround": Fast,
  "Unlimited Revisions": Revisions,
};

function FeatureVisual({ name }) {
  const Visual = VISUALS[name];
  if (!Visual) return null;
  return (
    <div className="fv-box" aria-hidden="true">
      <span className="fv-live">LIVE</span>
      <svg viewBox="0 0 240 100" className="fv-svg">
        <Visual />
      </svg>
    </div>
  );
}

export default function VideoEditing() {
  const navigate = useNavigate();
  
  const go = (id) => {
    navigate("/");
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  const [current,  setCurrent]  = useState(0);
  const [prev,     setPrev]     = useState(null);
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

  /* Auto-advance every 5s */
  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [current, animating]);

  return (
    <>
      <Helmet>
        <title>Video Editing Services - Editing Cart</title>
        <meta name="description" content="Professional video editing services - precision cutting, color grading, sound design, and fast turnaround. Transform your footage into cinematic stories." />
      </Helmet>
      <div className="sp-wrapper">

      {/* ══════════════ HERO ══════════════ */}
      <section className="sp-hero" aria-label="Video Editing Service">

        {/* Slide backgrounds */}
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`sp-slide ${i === current ? "sp-slide--active" : ""} ${i === prev ? "sp-slide--prev" : ""}`}
            style={{ backgroundImage: `url(${slide.img})` }}
            aria-hidden={i !== current}
          />
        ))}

        {/* Overlays */}
        <div className="sp-hero__overlay" />
        <div className="sp-hero__bottom-fade" />

        {/* Slide tag — top right */}
        <div className="sp-hero__slide-tag" key={current}>
          <span className="sp-hero__slide-tag-dot" />
          {SLIDES[current].tag}
        </div>

        {/* Main content */}
        <div className="sp-hero__content">
          <div className="sp-hero__eyebrow">
            <span className="sp-hero__eyebrow-line" />
            <span className="sp-hero__eyebrow-text">Our Services</span>
          </div>
          <h1 className="sp-hero__title">
            Video<br /><span>Editing</span>
          </h1>
          <p className="sp-hero__sub">
            Raw footage transformed into cinematic stories. Every cut is intentional,
            every frame earns its place — from 15-second reels to feature-length films.
          </p>
          <div className="sp-hero__ctas">
            <button onClick={() => go("contact")} className="btn-primary">Start a Project</button>
            <button onClick={() => go("work")}    className="btn-ghost">View Work</button>
          </div>
        </div>

        {/* ── Slider controls — bottom bar ── */}
        <div className="sp-hero__slider-bar">
          {/* Caption */}
          <p className="sp-hero__caption" key={`cap-${current}`}>
            {SLIDES[current].caption}
          </p>

          {/* Dots + counter */}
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

        {/* Stats */}
        <div className="sp-hero__stats">
          {STATS.map((s) => (
            <div key={s.label} className="sp-hero__stat">
              <span className="sp-hero__stat-value">{s.value}</span>
              <span className="sp-hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="sp-hero__progress">
          <div className="sp-hero__progress-fill" key={`prog-${current}`} />
        </div>
      </section>

      {/* ── What we do ── */}
      <section className="sp-section">
        <div className="sp-section-top">
          <div className="sp-section-left">
            <div className="sp-section-label">What We Do</div>
            <h2 className="sp-section-heading">The Edit That<br />Holds Attention</h2>
            <p className="sp-body-text">
              We don't just cut footage — we build narratives. From the first selects
              review to the final export, every decision is made with your audience in mind.
            </p>
            <p className="sp-body-text">
              Weddings, brand films, documentaries, YouTube, social shorts — our workflow
              is built for speed without sacrificing quality.
            </p>
            <div className="sp-section-pills">
              <span className="sp-pill">48h First Cut</span>
              <span className="sp-pill">4K Delivery</span>
              <span className="sp-pill">3 Revisions</span>
            </div>
          </div>

          <ol className="sp-steps" aria-label="Editing process">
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

      {/* ── Feature cards ── */}
      <section className="sp-cards-section">
        <div className="sp-cards-inner">
          <div className="sp-section-label">What's Included</div>
          <h2 className="sp-section-heading">Everything in One Package</h2>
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

      {/* ── Tools ── */}
      <section className="sp-tools-section">
        <div className="sp-section-label">Tools We Use</div>
        <h2 className="sp-section-heading">Industry-Standard Software</h2>
        <div className="sp-divider" />
        <div className="sp-tools-grid">
          {TOOLS.map((t) => <span key={t} className="sp-tool-pill">{t}</span>)}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="sp-cta">
        <div className="sp-cta-inner">
          <div>
            <h2 className="sp-cta__heading">Ready to start your project?</h2>
            <p className="sp-cta__sub">Send us your footage. We'll reply with a quote and timeline within 24 hours.</p>
          </div>
          <button onClick={() => go("contact")} className="btn-primary">Get a Free Quote</button>
        </div>
      </section>

    </div>
    </>
  );
}