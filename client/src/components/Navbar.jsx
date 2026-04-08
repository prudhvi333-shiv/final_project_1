import { Link, NavLink } from "react-router-dom";

function Navbar({ isAuthenticated, onLogout, cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-slate-900">
          Handloom Store
        </Link>
        <div className="flex items-center gap-2 text-sm font-medium md:gap-4">
          <NavLink to="/" className="nav-item">
            Home
          </NavLink>
          <NavLink to="/add-product" className="nav-item">
            Add Product
          </NavLink>
          <NavLink to="/cart" className="nav-item">
            Cart ({cartCount})
          </NavLink>
          <NavLink to="/orders" className="nav-item">
            Orders
          </NavLink>
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className="nav-item">
                Login
              </NavLink>
              <NavLink to="/register" className="rounded-md bg-slate-900 px-3 py-2 text-white">
                Register
              </NavLink>
            </>
          ) : (
            <button
              onClick={onLogout}
              className="rounded-md border border-slate-300 px-3 py-2 text-slate-700 hover:bg-slate-100"
            >
              Logout
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
