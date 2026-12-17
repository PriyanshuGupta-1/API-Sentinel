function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </span>
        <span>API Sentinel</span>
      </div>
      <span className="nav-pill">
        <span className="nav-dot" />
        Monitoring Active
      </span>
    </header>
  );
}

export default Navbar;