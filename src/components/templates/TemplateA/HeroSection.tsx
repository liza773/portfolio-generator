// src/components/templates/TemplateA/HeroSection.tsx

import React from "react";

interface HeroProps {
  name: string;
  title: string;
  tagline: string;
  profileImage: string;
}

const HeroSection: React.FC<HeroProps> = ({ name, title, tagline, profileImage }) => {
  return (
    <section id="hero" style={{ textAlign: "center", padding: "2rem" }}>
      <img
        src={profileImage}
        alt={name}
        style={{ width: "150px", borderRadius: "50%", marginBottom: "1rem" }}
      />
      <h1>{name}</h1>
      <h2>{title}</h2>
      <p>{tagline}</p>
    </section>
  );
};

export default HeroSection;
