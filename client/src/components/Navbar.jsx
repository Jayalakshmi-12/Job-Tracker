import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-content">
        <NavLink className="brand" to="/" aria-label="JobTracker home">
          <span className="brand-mark" aria-hidden="true">
            J
          </span>
          <span>JobTracker</span>
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/applications"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Applications
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
