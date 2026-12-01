import { NavLink, Outlet } from "react-router-dom";

export function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="shell site-header__inner">
          <NavLink to="/" className="brand">
            Alterum <span>Monde parallèle</span>
          </NavLink>
          <nav className="nav" aria-label="Navigation principale">
            <NavLink to="/atlas" end>
              Atlas
            </NavLink>
            <NavLink to="/methode">Méthode</NavLink>
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="shell">
          <p>
            <strong>Alterum</strong> — simulation hypothétique. Les agents, cabinets et
            trajectoires sont fictifs ; ils explorent des chaînes de cause à effet, pas des
            prédictions.
          </p>
        </div>
      </footer>
    </>
  );
}
