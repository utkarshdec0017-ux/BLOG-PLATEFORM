import { useEffect, useState } from 'react';
import Spinner from '../../components/Spinner';
import { adminService } from '../../services/adminService';

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.users().then(({ data }) => setUsers(data.users)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <section className="grid gap-5">
      <h1 className="text-3xl font-black">Users management</h1>
      <div className="panel overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-black/10 dark:border-white/10">
              <th className="py-3">Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b border-black/5 last:border-0 dark:border-white/5">
                <td className="py-3 font-bold">{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
