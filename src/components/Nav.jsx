import { Link, useLocation }  from "react-router-dom";

function Nav() {
  const { pathname } = useLocation()
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          音楽
          <span style={{ fontSize: '0.7rem' }}>&nbsp;v{process.env.REACT_APP_VERSION}</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className={`nav-link ${pathname === "/" ? "nav-link-active active" : ""}`} to="/"><i className="fa-solid fa-music pe-2" />Local Player</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${pathname === "/radio" ? "nav-link-active active" : ""}`} to="/radio"><i className="fa-solid fa-radio pe-2" />Radio</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Nav;