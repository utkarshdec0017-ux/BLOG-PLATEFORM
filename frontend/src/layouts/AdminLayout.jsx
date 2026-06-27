import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/users', label: 'Users' },
  { to: '/admin/posts', label: 'Posts' }
];

export default function AdminLayout() {
  return (
    <section className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <aside className="panel h-fit">
        <h1 className="mb-4 text-xl font-bold">Admin</h1>
        <nav className="grid gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              end={link.to === '/admin'}
              to={link.to}
              className={({ isActive }) => `rounded-md px-3 py-2 text-sm font-semibold ${isActive ? 'bg-leaf text-white' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <Outlet />
    </section>
  );
}
