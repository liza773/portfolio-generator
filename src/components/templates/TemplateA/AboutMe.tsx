interface SocialLink {
  platform: string;
  link: string;
}

interface AboutProps {
  bio: string;
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
}

const AboutMe: React.FC<AboutProps> = ({ bio, email, phone, location, socials }) => {
  return (
    <section id="about" style={{ padding: "2rem" }}>
      <h2>About Me</h2>
      <p>{bio}</p>

      <ul>
        <li><strong>Email:</strong> {email}</li>
        <li><strong>Phone:</strong> {phone}</li>
        <li><strong>Location:</strong> {location}</li>
      </ul>

      <div style={{ marginTop: "1rem" }}>
        <h3>Socials:</h3>
        {socials.map((s, i) => (
          <a
            key={i}
            href={s.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginRight: "1rem" }}
          >
            {s.platform}
          </a>
        ))}
      </div>
    </section>
  );
};

export default AboutMe;
