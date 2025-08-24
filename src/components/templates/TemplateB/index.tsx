import React from "react";

/* ============ Types (match your TemplateA data shape) ============ */
interface SocialLink {
  platform: string;
  link: string;
}

interface Hero {
  name: string;
  title: string;
  tagline: string;
  profileImage: string;
}

interface About {
  bio: string;
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
}

interface Service {
  title: string;
  description: string;
}

interface Project {
  title: string;
  image: string;
  description: string;
}

interface Testimonial {
  quote: string;
  client: string;
}

interface BlogPost {
  title: string;
  summary: string;
}

interface ContactInfo {
  message: string;
  email: string;
  phone: string;
}

export interface TemplateBData {
  hero: Hero;
  about: About;
  skills: string[];
  services: Service[];
  portfolio: Project[];
  testimonials: Testimonial[];
  blog: BlogPost[];
  contact: ContactInfo;
  // template?: "A" | "B"  // optional selector you may already store
}

/* ====================== Sections (all inline) ====================== */
const HeroSection: React.FC<Hero> = ({ name, title, tagline, profileImage }) => (
  <section id="hero" style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      {profileImage ? (
        <img
          src={profileImage}
          alt={name}
          style={{ width: 96, height: 96, objectFit: "cover", borderRadius: "50%" }}
        />
      ) : null}
      <div>
        <h1 style={{ margin: 0, fontSize: 28 }}>{name}</h1>
        <p style={{ margin: "4px 0", color: "#6b7280" }}>{title}</p>
        <p style={{ margin: 0 }}>{tagline}</p>
      </div>
    </div>
  </section>
);

const AboutMe: React.FC<About> = ({ bio, email, phone, location, socials }) => (
  <section id="about" style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb" }}>
    <h2 style={{ marginTop: 0 }}>About</h2>
    <p>{bio}</p>
    <ul style={{ listStyle: "none", padding: 0, margin: "12px 0" }}>
      <li><strong>Email:</strong> {email}</li>
      <li><strong>Phone:</strong> {phone}</li>
      <li><strong>Location:</strong> {location}</li>
    </ul>
    {Array.isArray(socials) && socials.length > 0 && (
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {socials.map((s, i) => (
          <a key={i} href={s.link} target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb" }}>
            {s.platform}
          </a>
        ))}
      </div>
    )}
  </section>
);

const Skills: React.FC<{ skills: string[] }> = ({ skills }) => (
  <section id="skills" style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb" }}>
    <h2 style={{ marginTop: 0 }}>Skills</h2>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {(skills || []).map((s, i) => (
        <span key={i} style={{ padding: "6px 12px", background: "#f3f4f6", borderRadius: 999 }}>
          {s}
        </span>
      ))}
    </div>
  </section>
);

const Services: React.FC<{ services: Service[] }> = ({ services }) => (
  <section id="services" style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb" }}>
    <h2 style={{ marginTop: 0 }}>Services</h2>
    <div style={{ display: "grid", gap: 12 }}>
      {(services || []).map((srv, i) => (
        <div key={i} style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 12 }}>
          <h3 style={{ marginTop: 0 }}>{srv.title}</h3>
          <p style={{ marginBottom: 0 }}>{srv.description}</p>
        </div>
      ))}
    </div>
  </section>
);

const Portfolio: React.FC<{ projects: Project[] }> = ({ projects }) => (
  <section id="portfolio" style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb" }}>
    <h2 style={{ marginTop: 0 }}>Portfolio</h2>
    <div style={{ display: "grid", gap: 12 }}>
      {(projects || []).map((p, i) => (
        <div key={i} style={{ display: "flex", gap: 12, border: "1px solid #e5e7eb", padding: 12, borderRadius: 8 }}>
          {p.image ? (
            <img
              src={p.image}
              alt={p.title}
              style={{ width: 120, height: 80, objectFit: "cover", borderRadius: 6 }}
            />
          ) : null}
          <div>
            <h3 style={{ marginTop: 0 }}>{p.title}</h3>
            <p style={{ marginBottom: 0 }}>{p.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Testimonials: React.FC<{ testimonials: Testimonial[] }> = ({ testimonials }) => (
  <section id="testimonials" style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb" }}>
    <h2 style={{ marginTop: 0 }}>Testimonials</h2>
    <div style={{ display: "grid", gap: 12 }}>
      {(testimonials || []).map((t, i) => (
        <blockquote
          key={i}
          style={{
            margin: 0,
            padding: 12,
            borderLeft: "4px solid #d1d5db",
            background: "#f9fafb",
            borderRadius: 6,
          }}
        >
          <p style={{ margin: 0 }}>"{t.quote}"</p>
          <footer style={{ marginTop: 8, color: "#6b7280" }}>— {t.client}</footer>
        </blockquote>
      ))}
    </div>
  </section>
);

const Blog: React.FC<{ posts: BlogPost[] }> = ({ posts }) => (
  <section id="blog" style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb" }}>
    <h2 style={{ marginTop: 0 }}>Blog</h2>
    <div style={{ display: "grid", gap: 12 }}>
      {(posts || []).map((post, i) => (
        <article key={i} style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 12 }}>
          <h3 style={{ marginTop: 0 }}>{post.title}</h3>
          <p style={{ marginBottom: 0 }}>{post.summary}</p>
        </article>
      ))}
    </div>
  </section>
);

const Contact: React.FC<ContactInfo> = ({ message, email, phone }) => (
  <section id="contact" style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb" }}>
    <h2 style={{ marginTop: 0 }}>Contact</h2>
    <p>{message}</p>
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      <li><strong>Email:</strong> {email}</li>
      <li><strong>Phone:</strong> {phone}</li>
    </ul>
  </section>
);

const Footer: React.FC = () => (
  <footer style={{ padding: "16px 0", textAlign: "center", color: "#6b7280" }}>
    © {new Date().getFullYear()} Your Name. All rights reserved.
  </footer>
);

/* ========================== Template B =========================== */
interface TemplateBProps {
  data: TemplateBData;
}

const TemplateB: React.FC<TemplateBProps> = ({ data }) => {
  const hero = data?.hero || { name: "", title: "", tagline: "", profileImage: "" };
  const about = data?.about || { bio: "", email: "", phone: "", location: "", socials: [] };
  const skills = data?.skills || [];
  const services = data?.services || [];
  const projects = data?.portfolio || [];
  const testimonials = data?.testimonials || [];
  const posts = data?.blog || [];
  const contact = data?.contact || { message: "", email: "", phone: "" };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#ffffff" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 280,
          background: "#111827", // slate-900
          color: "#ffffff",
          padding: 20,
          position: "sticky",
          top: 0,
          alignSelf: "flex-start",
          height: "100vh",
          boxSizing: "border-box",
        }}
      >
        {/* Avatar + Name */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          {hero.profileImage ? (
            <img
              src={hero.profileImage}
              alt={hero.name}
              style={{
                width: 96,
                height: 96,
                objectFit: "cover",
                borderRadius: "50%",
                border: "2px solid #374151",
              }}
            />
          ) : null}
          <h2 style={{ margin: "12px 0 4px", fontSize: 20 }}>{hero.name}</h2>
          <p style={{ margin: 0, color: "#9ca3af" }}>{hero.title}</p>
        </div>

        {/* Nav */}
        <nav style={{ display: "grid", gap: 10 }}>
          {[
            ["hero", "Home"],
            ["about", "About"],
            ["skills", "Skills"],
            ["services", "Services"],
            ["portfolio", "Portfolio"],
            ["testimonials", "Testimonials"],
            ["blog", "Blog"],
            ["contact", "Contact"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={`#${href}`}
              style={{
                color: "#d1d5db",
                textDecoration: "none",
                padding: "8px 10px",
                borderRadius: 6,
                background: "#1f2937",
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: "24px 32px" }}>
        <HeroSection {...hero} />
        <AboutMe {...about} />
        <Skills skills={skills} />
        <Services services={services} />
        <Portfolio projects={projects} />
        <Testimonials testimonials={testimonials} />
        <Blog posts={posts} />
        <Contact {...contact} />
        <Footer />
      </main>
    </div>
  );
};

export default TemplateB;
