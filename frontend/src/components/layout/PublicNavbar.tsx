import { Link, useLocation } from "react-router-dom";

interface Props {
  isInterview?: boolean;
}

export function PublicNavbar({ isInterview }: Props) {
  const location = useLocation();

  return (
    <nav className="glass-nav glass">
      <Link to="/" className="nav-logo">
        <span className="nav-logo-mark">A</span>
        Interview&nbsp;Ace
      </Link>
      <div className="nav-links">
        {!isInterview ? (
          <>
            <Link to="/features" className={location.pathname === "/features" ? "active" : ""}>Features</Link>
            <Link to="/how-it-works" className={location.pathname === "/how-it-works" ? "active" : ""}>How it works</Link>
            <Link to="/open-source" className={location.pathname === "/open-source" ? "active" : ""}>Open source</Link>
            <Link to="/install" className={location.pathname === "/install" ? "active" : ""}>Install</Link>
          </>
        ) : null}
      </div>
      {!isInterview ? (
        <Link to="/setup" className="nav-cta glass glass-btn">
          Start practicing →
        </Link>
      ) : (
        <Link to="/" className="nav-cta glass glass-btn" onClick={(e) => {
          if (!confirm("Are you sure you want to end this session?")) {
            e.preventDefault();
          }
        }}>
          End session
        </Link>
      )}
    </nav>
  );
}
