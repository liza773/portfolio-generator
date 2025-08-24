interface Project {
  title: string;
  image: string;
  description: string;
}

interface PortfolioProps {
  projects: Project[];
}

const Portfolio: React.FC<PortfolioProps> = ({ projects }) => {
  return (
    <section id="portfolio" style={{ padding: "2rem" }}>
      <h2>Portfolio</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {projects.map((p, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ddd",
              padding: "1rem",
              borderRadius: "8px",
              width: "250px",
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              style={{ width: "100%", borderRadius: "6px" }}
            />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
