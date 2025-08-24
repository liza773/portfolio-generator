const Footer = () => {
  return (
    <footer
      style={{
        padding: "1rem",
        textAlign: "center",
        marginTop: "2rem",
        borderTop: "1px solid #ddd",
      }}
    >
      <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
