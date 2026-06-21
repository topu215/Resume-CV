import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold">
            CV
          </div>
          <span className="text-lg font-semibold text-slate-800">CV Maker</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
            Home
          </Link>
          {user && (
            <Link to="/builder" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
              Builder
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-slate-700 sm:inline">
                Hi, {user.name}
              </span>
              <button onClick={handleLogout} className="btn-secondary">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;