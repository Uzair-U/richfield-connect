import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>Richfield Graduate Institute of Technology</p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/feed">Feed</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
