// src/pages/ProfessionalsList.tsx
import { Link } from "react-router-dom";

const ProfessionalsList = () => {
  const data = JSON.parse(localStorage.getItem("portfolioData") || "{}");

  if (!data || !data.hero) {
    return <p>No professionals found. Please fill out the form first.</p>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Professionals</h2>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "1rem",
          width: "300px",
        }}
      >
        <img
          src={data.hero.profileImage}
          alt={data.hero.name}
          style={{ width: "100%", borderRadius: "6px" }}
        />
        <h3>{data.hero.name}</h3>
        <p>{data.hero.title}</p>
        <p>{data.about?.bio}</p>

        <div>
          <strong>Skills:</strong>
          <ul>
            {(data.skills || []).map((s: string, i: number) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <Link to="/portfolio/1">
          <button style={{ marginTop: "1rem" }}>View Portfolio</button>
        </Link>
      </div>
    </div>
  );
};

export default ProfessionalsList;
