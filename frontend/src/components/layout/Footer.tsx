import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer>
      <div>© 2026 Interview Ace · Crafted with care</div>
      <div className="footer-links">
        <Link to="/open-source">GitHub</Link>
        <Link to="/install">Docs</Link>
        <a href="#">Discord</a>
      </div>
    </footer>
  );
}
