import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowUpRight, Instagram, Menu, X, MessageCircle,
  PenTool, PanelsTopLeft, Megaphone, Clapperboard, Sparkles, Send, CheckCircle2
} from "lucide-react";
import { supabase } from "./supabase";
import "./styles.css";

const INSTAGRAM = "https://www.instagram.com/thejr_edits/";
const WHATSAPP = "https://wa.me/96181705014";
const EMAIL = "thejredits1@gmail.com";

const fallbackProjects = [
  {
    title: "Hayfa Tech",
    client_name: "Hayfa Tech",
    type: "Social Media Design",
    category: "Posts",
    note: "A bold digital presence for a tech and accessories brand.",
    accent: "pink",
    initials: "HT"
  },
  {
    title: "Eat Healthy by Sandra",
    client_name: "Eat Healthy by Sandra",
    type: "Brand Content & Campaigns",
    category: "Campaigns",
    note: "Wellness-focused creative communication and promotional design.",
    accent: "blue",
    initials: "EH"
  },
  {
    title: "Glaze Cakes n Sweets",
    client_name: "Glaze Cakes n Sweets",
    type: "Content Direction",
    category: "Posts",
    note: "Product-led storytelling for a sweets and pastry brand.",
    accent: "cream",
    initials: "G"
  },
  {
    title: "Beyoutiful by Hanadii",
    client_name: "Beyoutiful by Hanadii",
    type: "Social Media Design",
    category: "Posts",
    note: "A refined visual language for a beauty and wellness brand.",
    accent: "pink",
    initials: "BH"
  }
];

const services = [
  {
    icon: PenTool,
    no: "01",
    title: "Graphic Design",
    text: "Visuals with purpose, personality and a clear point of view.",
    tags: ["Social media design", "Print design", "Advertising creatives"]
  },
  {
    icon: Sparkles,
    no: "02",
    title: "Branding & Identity",
    text: "Distinctive identities that help brands look consistent and memorable.",
    tags: ["Logo design", "Visual identity", "Brand assets"]
  },
  {
    icon: PanelsTopLeft,
    no: "03",
    title: "Social Media Management",
    text: "A considered content presence built to connect with the right audience.",
    tags: ["Content planning", "Account management", "Monthly reports"]
  },
  {
    icon: Clapperboard,
    no: "04",
    title: "Content Creation",
    text: "Ideas shaped into engaging posts, reels and campaign stories.",
    tags: ["Creative direction", "Reels editing", "Scripts & concepts"]
  },
  {
    icon: Megaphone,
    no: "05",
    title: "Advertising",
    text: "Campaign visuals and creative thinking designed to make an impact.",
    tags: ["Campaign concepts", "Ad creatives", "Promotions"]
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projects, setProjects] = useState(fallbackProjects);

  // Filter states
  const [activeClient, setActiveClient] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Graphic Design",
    message: ""
  });

  const [status, setStatus] = useState("idle");

  // Client filters
 // Get unique client names
const clients = [
  "All",
  ...Array.from(
    new Map(
      projects
        .map(p => p.client_name?.trim())
        .filter(Boolean)
        .map(name => [name.toLowerCase(), name])
    ).values()
  )
];

// Category filters
const categories = ["All", "Posts", "Stories", "Campaigns"];

// Normalize category names
const normalizeCategory = (category) => {
  const value = category?.trim().toLowerCase();

  if (value === "post" || value === "posts") return "Posts";
  if (value === "story" || value === "stories") return "Stories";
  if (value === "campaign" || value === "campaigns") return "Campaigns";

  return value;
};

// Apply both filters together
const filteredProjects = projects.filter(p => {
  const matchesClient =
    activeClient === "All" ||
    p.client_name?.trim().toLowerCase() === activeClient.toLowerCase();

  const matchesCategory =
    activeCategory === "All" ||
    normalizeCategory(p.category) === activeCategory;

  return matchesClient && matchesCategory;
});

// Load projects from Supabase
useEffect(() => {
  if (!supabase) return;

  supabase
    .from("projects")
    .select("id,title,type,category,description,cover_url,accent,initials,client_name")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .then(({ data, error }) => {
      if (error) {
        console.error("Error loading projects:", error);
        return;
      }

      if (data?.length) {
        setProjects(
          data.map(p => ({
            ...p,
            note: p.description
          }))
        );
      }
    });
}, []);
  const closeMenu = () => setMenuOpen(false);

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  async function submitContact(e) {
    e.preventDefault();
    setStatus("sending");

    try {
      if (supabase) {
        const { error } = await supabase
          .from("inquiries")
          .insert([form]);

        if (error) throw error;
      }

      const response = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Message could not be sent.");
      }

      setStatus("success");

      setForm({
        name: "",
        email: "",
        service: "Graphic Design",
        message: ""
      });

    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="THEJR EDITS home">
          <img src="/thejr-edits-logo.webp" alt="THEJR EDITS logo" />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-kicker">
            <span className="live-dot"></span>
            INDEPENDENT CREATIVE DESIGNER
            <span className="kicker-line"></span>
            JBEIL, LEBANON
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                DESIGN THAT SPEAKS. BRANDS THAT STAND OUT.
              </p>

              <h1>
                Good ideas<br />
                deserve <span className="highlight">great</span><br />
                design<span className="blue-period">.</span>
              </h1>

              <p className="hero-desc">
                I’m Joseph — a graphic designer and social media manager
                turning ideas into thoughtful visuals and meaningful
                digital experiences.
              </p>

              <div className="hero-actions">
                <a className="button button-dark" href="#work">
                  Explore my work <ArrowDownRight size={17} />
                </a>

                <a className="text-link" href="#contact">
                  Start a project <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="hero-social">
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                  <Instagram size={16} /> @thejr_edits
                </a>
                <span>CREATIVE THINKING. CLEAR EXECUTION.</span>
              </div>
            </div>

            <div className="hero-art">
              <div className="art-frame">
                <div className="frame-top">
                  <span>THE CREATIVE SPACE</span>
                  <span>01 / 05</span>
                </div>

                <div className="art-big">
                  IDEAS<span>INTO</span><em>IMPACT.</em>
                </div>

                <div className="art-sticker sticker-pink">
                  THINK<br />CREATE<br />DESIGN
                </div>

                <div className="art-sticker sticker-blue">
                  MAKE IT<br />MATTER ↗
                </div>

                <div className="art-bottom">
                  <span>VISUAL IDENTITY / DIGITAL CONTENT</span>
                  <span>THEJR EDITS®</span>
                </div>
              </div>

              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <span className="hero-star">✳</span>
            </div>
          </div>

          <a href="#work" className="scroll-cue">
            SCROLL TO EXPLORE <span></span>
          </a>
        </section>

        {/* SELECTED WORK */}
        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A FEW THINGS I’VE MADE</p>
              <h2>Selected <span>work.</span></h2>
            </div>

            <p className="section-intro">
              A mix of visual identities, social content and creative
              campaigns made to give brands their own voice.
            </p>
          </div>

          {/* CLIENT FILTERS */}
          <div className="client-filters" aria-label="Filter projects by client">
            {clients.map(client => (
              <button
                key={client}
                type="button"
                className={
                  activeClient === client
                    ? "filter-button active"
                    : "filter-button"
                }
                onClick={() => setActiveClient(client)}
              >
                {client === "All" ? "ALL" : client.toUpperCase()}
              </button>
            ))}
          </div>

          {/* CATEGORY FILTERS */}
          <div className="category-filters" aria-label="Filter projects by category">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category
                    ? "filter-button active"
                    : "filter-button"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category === "All" ? "ALL CATEGORIES" : category.toUpperCase()}
              </button>
            ))}
          </div>

          {/* FILTERED PROJECTS */}
          <div className="project-grid">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((p, i) => (
                <article
                  className={`project-card ${p.accent || "blue"}`}
                  key={p.id || `${p.client_name}-${p.title}-${i}`}
                >
                  <div className="project-visual">
                    {p.cover_url ? (
                      <img src={p.cover_url} alt={p.title} />
                    ) : (
                      <div className="project-placeholder">
                        <span className="project-index">
                          PROJECT / 0{i + 1}
                        </span>

                        <strong>
                          {p.initials ||
                            p.title.split(" ").map(w => w[0]).join("").slice(0, 3)}
                        </strong>

                        <span className="placeholder-caption">
                          {p.category || "CREATIVE PROJECT"}
                        </span>
                      </div>
                    )}

                    <span className="project-arrow">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  <div className="project-meta">
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.type || p.category}</p>
                    </div>

                    <span>0{i + 1}</span>
                  </div>

                  {p.note && (
                    <p className="project-note">{p.note}</p>
                  )}
                </article>
              ))
            ) : (
              <p className="no-projects">
                No projects found in this category yet.
              </p>
            )}
          </div>

          <p className="work-footnote">
            PROJECT PREVIEWS CAN BE UPDATED AS YOUR PORTFOLIO GROWS.
          </p>
        </section>

        {/* SERVICES */}
        <section className="services-section" id="services">
          <div className="section-wrap">
            <div className="section-heading light-heading">
              <div>
                <p className="eyebrow">WHAT I CAN DO FOR YOU</p>
                <h2>
                  Creative ideas.<br />
                  <span>Real purpose.</span>
                </h2>
              </div>

              <p className="section-intro">
                From the first concept to the final post, I help businesses
                show up with clarity and confidence.
              </p>
            </div>

            <div className="service-list">
              {services.map((s) => {
                const Icon = s.icon;

                return (
                  <article className="service-row" key={s.no}>
                    <span className="service-no">{s.no}</span>

                    <div className="service-icon">
                      <Icon size={23} />
                    </div>

                    <div className="service-main">
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>

                    <div className="service-tags">
                      {s.tags.map(t => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>

                    <ArrowUpRight className="service-arrow" size={20} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section section-wrap" id="about">
          <div className="about-mark">
            <img src="/thejr-edits-logo.webp" alt="THEJR EDITS" />
            <span>EST. IN CREATIVITY</span>
          </div>

          <div className="about-copy">
            <p className="eyebrow">A LITTLE ABOUT ME</p>

            <h2>
              Not just design.<br />
              <span>A point of view.</span>
            </h2>

            <p>
              I’m Joseph Rouhana, a graphic designer and social media
              manager based in Jbeil, Lebanon. I enjoy combining strong
              visuals, clear communication and creative thinking to
              help brands stand out.
            </p>

            <p>
              My approach is simple: understand the idea, find the right
              visual direction, and create work that feels intentional.
            </p>

            <a
              className="text-link"
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
            >
              Follow my creative journey <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy">
              <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

              <h2>
                Let’s make<br />
                something <span>stand out.</span>
              </h2>

              <p>
                Tell me a little about what you're working on.
                Let's create something people remember.
              </p>

              <div className="direct-links">
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                  <span className="direct-icon"><Instagram /></span>
                  <span>
                    <small>INSTAGRAM</small>
                    <strong>@thejr_edits</strong>
                  </span>
                  <ArrowUpRight />
                </a>

                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                  <span className="direct-icon"><MessageCircle /></span>
                  <span>
                    <small>WHATSAPP</small>
                    <strong>Chat with me</strong>
                  </span>
                  <ArrowUpRight />
                </a>

                <a href={`mailto:${EMAIL}`}>
                  <span className="direct-icon"><Send /></span>
                  <span>
                    <small>EMAIL</small>
                    <strong>{EMAIL}</strong>
                  </span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={submitContact}>
              <h3>Send an inquiry <span>↗</span></h3>

              <label>
                Your name
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="How should I call you?"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                What do you need?
                <select
                  name="service"
                  value={form.service}
                  onChange={update}
                >
                  <option>Graphic Design</option>
                  <option>Branding & Logo Design</option>
                  <option>Social Media Management</option>
                  <option>Content Creation</option>
                  <option>Advertising Campaign</option>
                  <option>Something else</option>
                </select>
              </label>

              <label>
                Tell me about your project
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="A few details about your idea..."
                  rows="4"
                  required
                />
              </label>

              <button
                className="button button-dark submit-button"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send message"}
                <ArrowUpRight size={17} />
              </button>

              {status === "success" && (
                <p className="form-status success">
                  <CheckCircle2 size={16} />
                  Message sent. Thanks for reaching out!
                </p>
              )}

              {status === "error" && (
                <p className="form-status error">
                  Something went wrong. Please contact me directly
                  through WhatsApp or email.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a href="#home" className="footer-logo">
          <img src="/thejr-edits-logo.webp" alt="THEJR EDITS logo" />
        </a>

        <span>
          © {new Date().getFullYear()} THEJR EDITS. ALL RIGHTS RESERVED.
        </span>

        <div>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">
            INSTAGRAM <ArrowUpRight size={13} />
          </a>

          <a href={WHATSAPP} target="_blank" rel="noreferrer">
            WHATSAPP <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={23} />
      </a>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
