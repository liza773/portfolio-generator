interface ContactProps {
  message: string;
  email: string;
  phone: string;
}

const Contact: React.FC<ContactProps> = ({ message, email, phone }) => {
  return (
    <section id="contact" style={{ padding: "2rem" }}>
      <h2>Contact</h2>
      <p>{message}</p>
      <ul>
        <li><strong>Email:</strong> {email}</li>
        <li><strong>Phone:</strong> {phone}</li>
      </ul>
    </section>
  );
};

export default Contact;
