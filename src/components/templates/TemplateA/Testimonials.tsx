interface Testimonial {
  quote: string;
  client: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  return (
    <section id="testimonials" style={{ padding: "2rem" }}>
      <h2>Testimonials</h2>
      {testimonials.map((t, i) => (
        <blockquote
          key={i}
          style={{
            margin: "1rem 0",
            padding: "1rem",
            borderLeft: "4px solid #ccc",
            background: "#f9f9f9",
          }}
        >
          <p>"{t.quote}"</p>
          <footer>- {t.client}</footer>
        </blockquote>
      ))}
    </section>
  );
};

export default Testimonials;
