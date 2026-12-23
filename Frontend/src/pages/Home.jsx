// ═══════════════════════════════════════════════════════════════
// Home.jsx - Complete consolidated home page with ALL sections
// ═══════════════════════════════════════════════════════════════
import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { 
  ArrowIcon, InstagramIcon, YoutubeIcon, LinkedinIcon, PlayIcon, MailIcon, WhatsAppIcon, PhoneIcon, ICON_MAP 
} from "../components/icons";
import Reveal from "../components/Reveal";
import { SERVICES, STATS, TOOLS, TIMELINE, WORK } from "../constants";
import localImg from "../assets/EditingCartimg1.png";
import localImg2 from "../assets/EditingCartimg2.png";
import localImg3 from "../assets/EditingCartimg3.png";
import reelVideo from "../assets/BehindsTheCuts.mp4";
import "./Home.css";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// ═══════════════════════════════════════════════════════════════
// HERO SECTION
// ═══════════════════════════════════════════════════════════════
const SLIDES = [
  { src: localImg,  label: "Editing Cart",    tag: "Studio"            },
  { src: "https://images.unsplash.com/photo-1601506521793-dc748fc80b67?w=900&q=80&fit=crop&auto=format",
                    label: "On Set Shoot",    tag: "Cinematography"    },
  { src: localImg2, label: "Film Production", tag: "Behind the Scenes" },
  { src: localImg3, label: "Directing",       tag: "Film Set"          },
  { src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=900&q=80&fit=crop&auto=format",
                    label: "Color Grading",   tag: "Post Production"   },
];

const HERO_STATS = [
  { value: "150+", label: "Projects Completed" },
  { value: "100+", label: "Happy Clients" },
  { value: "5+",   label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
];

function HeroSection() {
  const [active, setActive] = useState(0);
  const [flashTick, setFlashTick] = useState(0);
  const [frameFlash, setFrameFlash] = useState(false);
  const hovered = useRef(false);
  const autoplayRef = useRef(null);

  const triggerFlash = () => {
    setFlashTick((t) => t + 1);
    setFrameFlash(true);
    setTimeout(() => setFrameFlash(false), 210);
  };

  const startAutoplay = () => {
    clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      if (!hovered.current) {
        setActive((a) => (a + 1) % SLIDES.length);
        triggerFlash();
      }
    }, 3000);
  };

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(autoplayRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (idx) => {
    if (idx === active) return;
    setActive(idx);
    triggerFlash();
  };

  const prev = () => goTo((active - 1 + SLIDES.length) % SLIDES.length);
  const next = () => goTo((active + 1) % SLIDES.length);

  return (
    <section id="home" aria-label="Hero" className="hero-section">
      <div aria-hidden="true" className="hero-preload">
        {SLIDES.map((s) => <img key={s.src} src={s.src} alt="" />)}
      </div>
      <div aria-hidden="true" className="hero-glow" />
      
      <div className="hero-grid">
        <div>
          <div className="anim-1 hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            <span className="hero-eyebrow-text">Video Editor &amp; Creator</span>
          </div>
          
          <h1 className="anim-1 hero-headline">
            We Edit Stories That<br />Stay With You
          </h1>
          
          <p className="anim-2 hero-subcopy">
            Turning raw footage into cinematic masterpieces.<br />
            Every cut. Every frame. Every emotion.
          </p>
          
          <div className="anim-2 hero-ctas">
            <button onClick={() => scrollTo("work")} className="btn-primary">
              <PlayIcon style={{ width: "12px", height: "12px" }} />
              Watch Showreel
            </button>
            <button onClick={() => scrollTo("work")} className="btn-ghost">
              View Projects
              <ArrowIcon style={{ width: "14px", height: "14px" }} />
            </button>
          </div>
          
          <div className="anim-3 hero-stats-row">
            {HERO_STATS.map((s, i) => (
              <div key={s.label} className={`stat-item${i !== 0 ? " stat-item-bordered" : ""}`}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="anim-2 hero-right-col">
          <div className={`slider-frame${frameFlash ? " slider-frame--flash" : ""}`}
               onMouseEnter={() => { hovered.current = true; }}
               onMouseLeave={() => { hovered.current = false; }}>
            <div className="slider-wrapper">
              <img key={active} src={SLIDES[active].src} alt={SLIDES[active].label} className="slide-img shutter-in" />
            </div>
            <div className="gradient-overlay z-2" />
            <div key={flashTick} className="shutter-flash flash-active" aria-hidden="true" />
            
            <div className="play-button-wrap">
              <button onClick={() => scrollTo("work")} aria-label="Play reel" className="play-btn">
                <PlayIcon className="play-icon" />
              </button>
              <span className="play-label">Play Reel</span>
            </div>
            
            <div className="slide-info">
              <span className="slide-tag">{SLIDES[active].tag}</span>
              <span className="slide-name">{SLIDES[active].label}</span>
            </div>
            
            <div className="slide-counter">
              <span className="slide-counter-text">
                <span className="counter-active">{String(active + 1).padStart(2, "0")}</span>
                {" / "}{String(SLIDES.length).padStart(2, "0")}
              </span>
            </div>
            
            <span aria-hidden="true" className="corner corner-tl" />
            <span aria-hidden="true" className="corner corner-tr" />
            <span aria-hidden="true" className="corner corner-bl" />
            <span aria-hidden="true" className="corner corner-br" />
          </div>
          
          <div className="filmstrip">
            <button onClick={prev} aria-label="Previous slide" className="nav-btn">
              <ArrowIcon className="nav-icon-prev" />
            </button>
            {SLIDES.map((slide, i) => (
              <button key={i} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`}
                      className={`thumb${i === active ? " thumb-active" : ""}`}>
                <img src={slide.src} alt={slide.label} className="thumb-img" />
                {i === active && <span className="thumb-indicator" />}
              </button>
            ))}
            <button onClick={next} aria-label="Next slide" className="nav-btn">
              <ArrowIcon className="nav-icon-next" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="hero-social">
        <span className="social-label">Follow</span>
        <div className="social-divider" />
        {[
          { Icon: InstagramIcon, label: "Instagram" },
          { Icon: YoutubeIcon,   label: "YouTube" },
          { Icon: LinkedinIcon,  label: "LinkedIn" },
        ].map(({ Icon, label }) => (
          <a key={label} href="#" aria-label={label} className="social-link">
            <Icon className="social-icon" />
          </a>
        ))}
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// SHOWCASE SECTION (Video Editor Timeline Preview)
// ═══════════════════════════════════════════════════════════════
const PROJECTS = [
  {
    id: 1, title: "Mountain Echoes: Solo Ascent", client: "Summit Media Group", tag: "Cinematic",
    duration: "02:45", fps: "23.976", codec: "RAW ProRes 422", file: "EC_MNT720_02.4.75",
    thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=160&h=90&fit=crop&q=70",
    preview: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80&fit=crop",
    timeline: [
      { track: "Cinematic Video", clips: ["Epic Drone Ascent", "Sunrise Peak", "Cliff Edge", "Glacier Walk"], colors: ["#7C3AED","#7C3AED","#7C3AED","#7C3AED"] },
      { track: "Transitions", clips: ["Lens Flare", "Light Leak"], colors: ["#C9A84C","#C9A84C"] },
      { track: "Score", clips: ["The Ascent"], colors: ["#16A34A"] },
    ],
  },
  {
    id: 2, title: "Volt: Neon Tokyo", client: "Volt Outfitters", tag: "Social Short",
    duration: "00:38", fps: "60.000", codec: "H.264 4K", file: "EC_VOLT_NK_01.2",
    thumb: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=160&h=90&fit=crop&q=70",
    preview: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=80&fit=crop",
    timeline: [
      { track: "Footage", clips: ["Model Walk", "Jacket Detail", "Street Bokeh"], colors: ["#7C3AED","#7C3AED","#7C3AED"] },
      { track: "Beat Cuts", clips: ["Bass Hit 1", "Bass Hit 2", "Drop"], colors: ["#C9A84C","#C9A84C","#C9A84C"] },
    ],
  },
  {
    id: 3, title: "Monarch X: AirPower Commercial", client: "Monarch Core Technologies", tag: "Commercial",
    duration: "01:15", fps: "24.000", codec: "ProRes 4444", file: "EC_MNRCH_X_01.5",
    thumb: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=160&h=90&fit=crop&q=70",
    preview: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=80&fit=crop",
    timeline: [
      { track: "Cinematic Video", clips: ["Product Hero", "Tech Details", "Lifestyle"], colors: ["#7C3AED","#7C3AED","#7C3AED"] },
      { track: "Graphics", clips: ["Logo Reveal", "Specs Overlay"], colors: ["#C9A84C","#C9A84C"] },
      { track: "Audio Mix", clips: ["Brand Theme"], colors: ["#16A34A"] },
    ],
  },
  {
    id: 4, title: "How Sound Sells the Screen", client: "YouTube Tutorial", tag: "YouTube Longform",
    duration: "08:42", fps: "30.000", codec: "H.264 1080p", file: "EC_YT_SOUND_08.42",
    thumb: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=160&h=90&fit=crop&q=70",
    preview: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=900&q=80&fit=crop",
    timeline: [
      { track: "A-Roll", clips: ["Intro", "Chapter 1", "Chapter 2", "Outro"], colors: ["#7C3AED","#7C3AED","#7C3AED","#7C3AED"] },
      { track: "B-Roll", clips: ["Examples", "Screen Recordings"], colors: ["#C9A84C","#C9A84C"] },
      { track: "Audio", clips: ["Voiceover", "Music Bed"], colors: ["#16A34A","#16A34A"] },
    ],
  },
];

const TAG_COLORS = { 
  "Cinematic": "#7C3AED", 
  "Social Short": "#C9A84C",
  "Commercial": "#EA580C",
  "YouTube Longform": "#DC2626"
};
const pad = (n) => String(n).padStart(2, "0");

function ShowcaseSection() {
  const [selected, setSelected] = useState(PROJECTS[0]);
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);
  const [muted, setMuted] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (playing) timerRef.current = setInterval(() => setFrame((f) => f + 1), 80);
    else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [playing]);

  useEffect(() => { setPlaying(false); setFrame(0); }, [selected]);

  const fps = parseFloat(selected.fps) || 24;
  const [durM, durS] = selected.duration.split(":").map(Number);
  const durFrames = (durM * 60 + durS) * fps;
  const clampedFrame = Math.min(frame, durFrames);
  const playheadPct = durFrames > 0 ? (clampedFrame / durFrames) * 100 : 0;
  const tcSec = Math.floor(clampedFrame / fps);
  const timecode = `${pad(Math.floor(tcSec / 60))}:${pad(tcSec % 60)}`;

  useEffect(() => {
    if (frame >= durFrames && playing) setPlaying(false);
  }, [frame, durFrames, playing]);

  return (
    <section aria-label="Showcase" className="showcase-section">
      <div className="showcase-container">
        <Reveal>
          <div className="showcase-header">
            <div className="showcase-badge">
              <span className="showcase-badge-dot" />
              <span className="showcase-badge-text">Interactive Production Suite</span>
            </div>
            <h2 className="showcase-title">Where Premium Cuts Meet Strategic Pacing</h2>
            <p className="showcase-subtitle">Explore our real-world editing works.</p>
          </div>
        </Reveal>
        
        <Reveal delay={100}>
          <div className="showcase-grid">
            <div className="catalog-panel">
              <div className="catalog-header">
                <span className="catalog-header-label">Project Catalog</span>
              </div>
              {PROJECTS.map((project) => (
                <button key={project.id} onClick={() => setSelected(project)}
                        className={`catalog-item${selected.id === project.id ? " catalog-item-active" : ""}`}>
                  <div className="catalog-thumb">
                    <img src={project.thumb} alt="" className="catalog-thumb-img" />
                    <span className="catalog-thumb-duration">{project.duration}</span>
                  </div>
                  <div className="catalog-info">
                    <span className="catalog-tag" style={{ color: TAG_COLORS[project.tag] || "var(--gold)" }}>
                      {project.tag}
                    </span>
                    <p className="catalog-title" style={{ color: selected.id === project.id ? "#1A1A1A" : "#8A8A8A" }}>
                      {project.title}
                    </p>
                    <p className="catalog-client">{project.client}</p>
                  </div>
                </button>
              ))}
            </div>
            
            <div className="preview-panel">
              <div className="preview-topbar">
                <div className="preview-topbar-left">
                  <span className="light-dot light-red" />
                  <span className="light-dot light-yellow" />
                  <span className="light-dot light-green" />
                  <span className="preview-filename">{selected.file}</span>
                </div>
              </div>
              
              <div className="preview-stage">
                <img src={selected.preview} alt={selected.title} className="preview-img" />
                <div className="preview-title-overlay">
                  <p className="preview-title-text">{selected.title}</p>
                </div>
                <button onClick={() => setPlaying((p) => !p)} className="preview-play-btn">
                  {playing ? <span className="pause-icon"><span className="pause-bar" /><span className="pause-bar" /></span>
                           : <PlayIcon className="preview-play-icon" />}
                </button>
              </div>
              
              <div className="playback-bar">
                <button onClick={() => setPlaying((p) => !p)} className="btn-primary">
                  <PlayIcon style={{ width: "10px", height: "10px" }} />
                  {playing ? "Pause" : "Play"}
                </button>
                <div className="scrubber" onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = (e.clientX - rect.left) / rect.width;
                  setFrame(Math.round(pct * durFrames));
                  setPlaying(false);
                }}>
                  <div className="scrubber-fill" style={{ width: `${playheadPct}%` }} />
                  <div className="scrubber-dot" style={{ left: `${playheadPct}%` }} />
                </div>
              </div>
              
              <div className="timeline-panel">
                <div className="timeline-header">
                  <span className="timeline-header-label">Timeline</span>
                  <span className="timeline-time">{timecode} / {selected.duration}</span>
                </div>
                <div className="timeline-tracks">
                  {selected.timeline.map((track, ti) => (
                    <div key={ti} className="timeline-track">
                      <span className="timeline-track-label">{track.track}</span>
                      <div className="timeline-clips">
                        {track.clips.map((clip, ci) => (
                          <div key={ci} className="timeline-clip" style={{ background: track.colors[ci] }}>
                            {clip}
                          </div>
                        ))}
                        <div className="timeline-playhead" style={{ left: `${playheadPct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ABOUT SECTION
// ═══════════════════════════════════════════════════════════════
const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

function AboutSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [duration, setDuration] = useState("00:00");
  const [videoError, setVideoError] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <Reveal>
          <h2 className="about-title">Behind the <span className="gold-text">cuts</span></h2>
          <div className="line-gold" />
        </Reveal>
        
        <div className="about-grid">
          <Reveal delay={100}>
            <div>
              <div className="about-monitor-wrap">
                <div className="about-monitor">
                  <div className="about-monitor-chrome">
                    <span className="about-monitor-dot" />
                    <span className="about-monitor-dot" />
                    <span className="about-monitor-dot" />
                  </div>

                  <div className="about-monitor-frame">
                    <video
                      ref={videoRef}
                      className="about-monitor-video"
                      src={reelVideo}
                      poster={localImg}
                      preload="metadata"
                      playsInline
                      onClick={togglePlay}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onTimeUpdate={(e) => {
                        const v = e.target;
                        setProgress(v.duration ? (v.currentTime / v.duration) * 100 : 0);
                        setCurrentTime(formatTime(v.currentTime));
                      }}
                      onLoadedMetadata={(e) => setDuration(formatTime(e.target.duration))}
                      onError={() => setVideoError(true)}
                    />

                    <button
                      type="button"
                      className={`about-monitor-play${isPlaying ? " is-playing" : ""}`}
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause reel" : "Play reel"}
                    >
                      <PlayIcon />
                    </button>
                  </div>

                  <div className="about-monitor-transport">
                    <button
                      type="button"
                      className="about-monitor-transport-btn"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      <PlayIcon />
                    </button>
                    <div className="about-monitor-bar">
                      <div className="about-monitor-progress" style={{ width: `${progress}%` }} />
                    </div>
                    <span className="about-monitor-time">
                      {currentTime} / {duration}
                    </span>
                  </div>
                </div>

                <div className="about-monitor-still">
                  <img src="https://picsum.photos/seed/editingcart-bts/400/300" alt="Behind the scenes" />
                </div>
              </div>

              <p className="about-tools-label">Tools &amp; Software</p>
              <div className="about-tools-bin">
                {TOOLS.map((tool) => (
                  <span key={tool} className="about-tool-chip">
                    <span className="about-tool-dot" />
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={200}>
            <ol className="about-timeline-list">
              {TIMELINE.map((item, i) => {
                const isCurrent = i === TIMELINE.length - 1;
                return (
                  <li key={i} className={`about-timeline-item${isCurrent ? " is-current" : ""}`}>
                    <span className="about-timeline-marker" />
                    <span className="about-timeline-year">{item.year}</span>
                    <h3 className="about-timeline-title">{item.title}</h3>
                    <p className="about-timeline-desc">{item.desc}</p>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// SERVICES SECTION
// ═══════════════════════════════════════════════════════════════
const CARD_IMAGES = [
  localImg, localImg2, localImg3,
  "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=75&fit=crop&auto=format",
];

function ServicesSection() {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <Reveal>
          <h2 className="services-title">What I bring to the <span className="gold-text">timeline</span></h2>
          <div className="line-gold" />
        </Reveal>
        
        <div className="services-grid">
          {SERVICES.map((service, i) => {
            const ServiceIcon = ICON_MAP[service.iconKey];
            return (
              <Reveal key={service.title} delay={i * 70}>
                <article className="svc-card">
                  <div className="svc-icon-wrap">
                    {ServiceIcon && <ServiceIcon />}
                  </div>
                  <span className="svc-number">0{i + 1}</span>
                  <h3 className="svc-title">{service.title}</h3>
                  <p className="svc-desc">{service.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// PORTFOLIO SECTION
// ═══════════════════════════════════════════════════════════════
function PortfolioSection() {
  return (
    <section id="work" className="portfolio-section">
      <div className="portfolio-container">
        <Reveal>
          <h2 className="portfolio-title">Featured <span className="gold-text">Work</span></h2>
          <div className="line-gold" />
        </Reveal>
        
        <div className="portfolio-grid">
          {WORK.map((item, i) => (
            <Reveal key={item.title} delay={i * 50}>
              <article className="portfolio-item">
                <img src={`https://picsum.photos/seed/${item.seed}/600/450`} alt={item.title} className="portfolio-img" />
                <div className="portfolio-overlay">
                  <div className="portfolio-play">
                    <PlayIcon className="portfolio-play-icon" />
                  </div>
                  <div className="portfolio-labels">
                    <span className="portfolio-item-category">{item.category}</span>
                    <h3 className="portfolio-item-title">{item.title}</h3>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// STATS SECTION
// ═══════════════════════════════════════════════════════════════
function useCounter(rawValue, start) {
  const numericStr = rawValue.replace(/[^0-9]/g, "");
  const suffix = rawValue.replace(/[0-9]/g, "");
  const target = parseInt(numericStr, 10) || 0;
  const [count, setCount] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!start) return;
    const duration = 1600;
    const startTime = performance.now();
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [start, target]);

  return `${count}${suffix}`;
}

function StatCell({ stat, start, borderLeft }) {
  const display = useCounter(stat.value, start);
  return (
    <div className="stat-cell" style={{ borderLeft: borderLeft ? "1px solid rgba(0,0,0,0.1)" : "none" }}>
      <p className="stat-value">{display}</p>
      <p className="stat-label">{stat.label}</p>
    </div>
  );
}

function StatsSection() {
  const [ref, setRef] = useState(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(ref);
    return () => obs.disconnect();
  }, [ref]);

  return (
    <section className="stats-section">
      <Reveal>
        <div ref={setRef} className="stats-row">
          {STATS.map((stat, i) => (
            <StatCell key={stat.label} stat={stat} start={started} borderLeft={i !== 0} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// CTA SECTION
// ═══════════════════════════════════════════════════════════════
function CTASection() {
  return (
    <section id="contact" className="cta-section">
      <div className="cta-container">
        <Reveal>
          <div className="cta-banner">
            <h2 className="cta-heading">
              Got a project in mind?<br />
              <span className="gold-text">Let&rsquo;s edit it together.</span>
            </h2>
            <p className="cta-subcopy">Send over your footage and deadline.</p>
            
            <div className="cta-buttons">
              <a href="mailto:hello@editingcart.com" className="btn-primary">
                <MailIcon style={{ width: "15px", height: "15px" }} />
                hello@editingcart.com
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="cta-wa-btn">
                <WhatsAppIcon style={{ width: "20px", height: "20px" }} />
              </a>
              <a href="tel:+919876543210" className="cta-call-btn">
                <PhoneIcon style={{ width: "16px", height: "16px" }} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN HOME COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function Home() {
  return (
    <>
      <Helmet>
        <title>Editing Cart - Premium Video Editing & Post Production</title>
        <meta name="description" content="Crafting cinematic experiences through professional video editing, 3D animation, and CGI. Transform your vision into reality." />
      </Helmet>
      <main>
        <HeroSection />
      <ShowcaseSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <StatsSection />
      <CTASection />
    </main>
    </>
  );
}