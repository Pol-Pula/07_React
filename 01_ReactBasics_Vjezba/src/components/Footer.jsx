function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        marginTop: 10,
        padding: "16px",
        borderTop: "1px solid grey",
        textAlign: "center",
      }}
    >
        <small>{year} Info kartice - Sva prava pridržana</small>
    </footer>
  );
}

export default Footer;