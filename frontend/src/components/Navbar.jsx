import { Edit3, LogOut, Menu, Moon, Sun, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const signOut = async () => {
    await logout();
    navigate('/');
  };

  const linkClass = ({ isActive }) => `rounded-md px-3 py-2 text-sm font-semibold ${isActive ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'hover:bg-black/5 dark:hover:bg-white/10'}`;

  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-[#f7f5f0]/90 backdrop-blur dark:border-white/10 dark:bg-[#101414]/90">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-black tracking-tight">Inkline</Link>
        <button className="btn-secondary p-2 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          <Menu size={18} />
        </button>
        <nav className={`${open ? 'grid' : 'hidden'} absolute left-4 right-4 top-20 gap-2 rounded-lg border border-black/10 bg-white p-3 shadow-soft dark:border-white/10 dark:bg-[#171d1d] md:static md:flex md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:dark:bg-transparent`}>
          <NavLink to="/posts" className={linkClass}>Posts</NavLink>
          {user && <NavLink to="/posts/new" className={linkClass}><Edit3 size={16} /> Write</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
          <button className="btn-secondary px-3" onClick={() => setDark((value) => !value)} aria-label="Toggle dark mode">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {user ? (
            <>
              <NavLink to="/profile" className={linkClass}><User size={16} /> {user.name}</NavLink>
              <button className="btn-secondary" onClick={signOut}><LogOut size={16} /> Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <Link to="/register" className="btn-primary">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
