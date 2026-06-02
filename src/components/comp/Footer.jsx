const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-white text-center py-4 mt-auto" style={{ backgroundColor: "#4a6741" }}>
      <div className="container">
        <p className="mb-1 fw-bold">ModernHome</p>
        <p className="mb-0 small text-secondary">
          &copy; {currentYear} ModernHome. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
