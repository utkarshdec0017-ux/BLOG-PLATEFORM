import { Calendar, Shield, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="mb-5 text-3xl font-black">Profile</h1>
      <div className="panel grid gap-4">
        <p className="flex items-center gap-3"><UserRound size={18} /> <strong>{user.name}</strong></p>
        <p className="text-black/70 dark:text-white/70">{user.email}</p>
        <p className="flex items-center gap-3"><Shield size={18} /> Role: <strong>{user.role}</strong></p>
        <p className="flex items-center gap-3"><Calendar size={18} /> Joined {new Date(user.createdAt).toLocaleDateString()}</p>
      </div>
    </section>
  );
}
