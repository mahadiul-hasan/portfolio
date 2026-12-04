import Nav from "@/components/Nav";

const WHATSAPP = "https://wa.me/8801773826249";
const EMAIL = "mdmahadiulhasan@gmail.com";
const GITHUB = "https://github.com/mahadiul-hasan";
const LINKEDIN = "https://www.linkedin.com/in/mahadiul-hasan";

const SKILLS = [
  "Next.js",
  "Vite",
  "Node.js",
  "TypeScript",
  "Python",
  "Go",
  "PHP / Laravel",
  "Microservices",
  "Docker",
  "Kafka",
  "RabbitMQ",
  "WebSockets",
  "gRPC",
  "SQL",
  "NoSQL",
];

type Project = {
  title: string;
  stack: string;
  blurb: string;
  linkLabel: string;
  href: string;
  external?: boolean;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
  {
    title: "BD SME CRM",
    stack: "Laravel · Livewire · MySQL · AI",
    blurb:
      "A complete CRM built for Bangladeshi SMEs — lead pipeline from Messenger & WhatsApp, invoicing with bKash, stock management, Pathao/Steadfast courier booking and AI features, sold as a one-time-purchase product with its own license server.",
    linkLabel: "View Product",
    // TODO: point to the CRM landing page once it goes live.
    href: "#",
    image: "/projects/crm.webp",
    imageAlt: "BD SME CRM dashboard preview",
  },
  {
    title: "Multi-vendor E-commerce",
    stack: "Node.js · Microservices · TypeScript · PostgreSQL",
    blurb:
      "A scalable multi-vendor marketplace built as independent microservices — vendor dashboards, payments, orders and analytics, designed for clean architecture and real-world load.",
    linkLabel: "GitHub",
    href: "https://github.com/mahadiul-hasan/Multi-vendor-Micro-service-E-commerce",
    external: true,
    image: "/projects/ecommerce.webp",
    imageAlt: "Multi-vendor E-commerce platform preview",
  },
  {
    title: "Digital Products Store",
    stack: "Laravel · Livewire · Filament · Stripe",
    blurb:
      "A storefront for selling digital products with secure file delivery (signed URLs, SHA-256 checks), zero-trust server-side pricing and Stripe payments — built for shared hosting.",
    linkLabel: "Case Study",
    href: "#contact",
    image: "/projects/store.webp",
    imageAlt: "Digital Products Store storefront preview",
  },
];

const SERVICES = [
  {
    title: "Web Development",
    line: "Custom web applications built with a modern stack — performant, responsive, SEO-ready and maintainable.",
    points: ["REST / GraphQL APIs", "Server-side rendering", "Performance optimization"],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "E-commerce Solutions",
    line: "From storefront to checkout — payments, inventory and vendor management built right.",
    points: ["Stripe & local payments", "Inventory & orders", "Analytics & integrations"],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    title: "Custom Business Software",
    line: "Internal tools, CRMs, dashboards and automations that streamline how your business runs.",
    points: ["Workflow automation", "Reporting dashboards", "Third-party integrations"],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

const STATS = [
  { value: "5+", label: "Years Experience" },
  { value: "13+", label: "GitHub Projects" },
  { value: "2", label: "Products Built & Launched" },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Full-Stack Developer</p>
              <h1>I build scalable web products</h1>
              <p className="hero-role">
                Full-Stack Developer — Next.js · Node.js · TypeScript
              </p>
              <p className="hero-text">
                I design and develop performant, secure and scalable web
                applications for businesses and startups. I focus on clean
                architecture, modern tooling, and products that are reliable,
                fast and user-friendly.
              </p>
              <div className="hero-actions">
                <a className="btn" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> Let&apos;s Work Together
                </a>
                <a className="btn btn-outline" href="#projects">
                  View Projects
                </a>
              </div>
              <ul className="hero-meta">
                <li>Available for freelance</li>
                <li>Based in Rangpur, Bangladesh</li>
                <li>Open to remote work</li>
              </ul>
            </div>

            <div className="hero-card">
              <img
                className="hero-photo"
                src="/profile.jpg"
                alt="Mahadiul Hasan"
                width={460}
                height={460}
              />
              <p className="hero-card-name">Mahadiul Hasan</p>
              <p className="hero-card-sub">Full-Stack Developer</p>
            </div>
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section id="skills" className="section skills">
          <div className="container">
            <p className="section-label">Tech Stack — Tools I Use Daily</p>
            <ul className="chip-row">
              {SKILLS.map((s) => (
                <li className="chip" key={s}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="section">
          <div className="container">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-sub">
              Selected work focused on real-world impact and clean architecture
            </p>
            <div className="card-grid">
              {PROJECTS.map((p) => (
                <article className="card project-card" key={p.title}>
                  <img
                    className="project-img"
                    src={p.image}
                    alt={p.imageAlt}
                    width={880}
                    height={587}
                    loading="lazy"
                  />
                  <h3>{p.title}</h3>
                  <p className="project-stack">{p.stack}</p>
                  <p className="card-text">{p.blurb}</p>
                  <a
                    className="card-link"
                    href={p.href}
                    {...(p.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {p.linkLabel} →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="section">
          <div className="container">
            <h2 className="section-title">Services</h2>
            <p className="section-sub">
              End-to-end technical solutions tailored to your business
            </p>
            <div className="card-grid">
              {SERVICES.map((s) => (
                <article className="card service-card" key={s.title}>
                  <div className="service-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p className="card-text">{s.line}</p>
                  <ul className="service-points">
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="section about">
          <div className="container about-grid">
            <div>
              <p className="section-label">About Me</p>
              <h2 className="section-title left">About</h2>
              <p className="about-text">
                I&apos;m Mahadiul, a full-stack developer based in Rangpur,
                Bangladesh, building web products since 2020. I enjoy turning
                complex business problems into simple, clean and efficient
                software — from e-commerce platforms and CRMs to real-time
                systems and microservices.
              </p>
              <p className="about-text">
                I work closely with founders and businesses to design, develop
                and ship products that solve real problems — from idea to
                deployment, with production-grade care for security, payment
                integrity and testing.
              </p>
              <div className="stats-row">
                {STATS.map((st) => (
                  <div className="stat" key={st.label}>
                    <p className="stat-value">{st.value}</p>
                    <p className="stat-label">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="cta-card" id="contact">
              <h3>Let&apos;s build something great together</h3>
              <p>Have a project or idea? Let&apos;s chat on WhatsApp and get started.</p>
              <a className="btn btn-dark" href={WHATSAPP} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> Message on WhatsApp
              </a>
              <p className="cta-alt">
                or email me at{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
              <p className="cta-note">Usually replies within a few hours · Available for new projects</p>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Mahadiul Hasan · Rangpur, Bangladesh</p>
          <div className="footer-links">
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
