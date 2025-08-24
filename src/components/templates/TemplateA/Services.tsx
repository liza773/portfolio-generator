interface Service {
  title: string;
  description: string;
}

interface ServicesProps {
  services: Service[];
}

const Services: React.FC<ServicesProps> = ({ services }) => {
  return (
    <section id="services" style={{ padding: "2rem" }}>
      <h2>Services</h2>
      <div>
        {services.map((service, index) => (
          <div key={index} style={{ marginBottom: "1rem" }}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
