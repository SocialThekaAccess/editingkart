import { Helmet } from "react-helmet-async";
import { ArrowIcon, PlayIcon, ICON_MAP } from "../components/icons";
import Reveal from "../components/Reveal";
import { SERVICES } from "../constants";
import img1 from "../assets/EditingCartimg1.png";
import img2 from "../assets/EditingCartimg2.png";
import img3 from "../assets/EditingCartimg3.png";
import "./AboutPage.css";

const STATS = [
  { value: "5+", label: "Years of experience" },
  { value: "250+", label: "Projects completed" },
  { value: "150+", label: "Happy clients" },
  { value: "10M+", label: "Views generated" },
];

const TOOLS = [
  {
    short: "Pr",
    name: "Premiere Pro",
    use: "Editing",
    color: "#9999FF",
    bg: "#00005B",
  },
  {
    short: "Ae",
    name: "After Effects",
    use: "Motion & VFX",
    color: "#CFC0FF",
    bg: "#2A0058",
  },
  {
    short: "DR",
    name: "DaVinci Resolve",
    use: "Colour grading",
    color: "#FFB48A",
    bg: "#2B1A1A",
  },
  {
    short: "C4D",
    name: "Cinema 4D",
    use: "3D animation",
    color: "#8FC7FF",
    bg: "#08264A",
  },
];

const FEATURES = [
  {
    title: "Cinematic Storytelling",
    desc: "We turn ideas into powerful visual stories that connect and inspire.",
  },
  {
    title: "Precision & Quality",
    desc: "Every cut, every color, every sound, perfect down to the last frame.",
  },
  {
    title: "Creativity With Purpose",
    desc: "We don't follow trends, we create visuals with meaning and impact.",
  },
];

const IMAGES = [img1, img2, img3];

/* section isi page par ho to wahan scroll karta hai */
const goToSection = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const VIDEO_ID = "YFmzjGaZH_I";

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us - Editing Cart</title>
        <meta name="description" content="Meet the creative minds behind Editing Cart. 5+ years of experience, 250+ projects completed, and counting." />
      </Helmet>
      <div className="ap-page">
      {/* Fixed background video */}
      <div className="ap-bg-video" aria-hidden="true">
        <iframe
          title="Background video"
          tabIndex={-1}
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&disablekb=1&playsinline=1&rel=0`}
          allow="autoplay; encrypted-media"
        />
        <div className="ap-bg-overlay" />
      </div>

      <section className="ap-hero">
        <div className="ap-wrap">
          <div>
            <h1 className="ap-title">
              Crafting cinematic <span>experiences</span>
            </h1>
            <p className="ap-tagline">
              We don&apos;t just edit videos. We craft emotions.
            </p>
            <div className="ap-cta">
              <button
                onClick={() => goToSection("contact")}
                className="btn-primary"
              >
                <PlayIcon /> Start a Project
              </button>
              <button onClick={() => goToSection("work")} className="ap-ghost">
                View Our Work <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="ap-wrap ap-stats">
        {STATS.map((s) => (
          <div key={s.label} className="ap-stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <section className="ap-section">
        <div className="ap-wrap">
          <Reveal>
            <h2 className="ap-heading">
              Why <span>Editing Cart</span>
            </h2>
            <div className="line-gold" />
          </Reveal>
          <div className="ap-features">
            {FEATURES.map((f, i) => {
              const Icon = ICON_MAP[SERVICES[i]?.iconKey] || PlayIcon;
              return (
                <Reveal key={f.title} delay={i * 80}>
                  <article className="ap-card">
                    <div className="ap-card-img">
                      <img src={IMAGES[i]} alt="" />
                    </div>
                    <div className="ap-card-body">
                      <div className="ap-card-icon">
                        <Icon />
                      </div>
                      <h3>{f.title}</h3>
                      <p>{f.desc}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ap-section ap-section--tint">
        <div className="ap-wrap">
          <Reveal>
            <h2 className="ap-heading">
              Tools we <span>master</span>
            </h2>
            <div className="line-gold" />
          </Reveal>
          <Reveal delay={100}>
            <div className="ap-timeline">
              {TOOLS.map((t, i) => (
                <div key={t.name} className="ap-track">
                  <div className="ap-track-tool">
                    <span
                      className="ap-tool-icon"
                      style={{ color: t.color, background: t.bg }}
                    >
                      {t.short}
                    </span>
                    <h3>{t.name}</h3>
                  </div>
                  <div className="ap-lane">
                    <span
                      className="ap-clip"
                      style={{ marginLeft: `${i * 14}%` }}
                    >
                      {t.use}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
    </>
  );
}