import { FileText, MessageCircle, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Spinner from '../../components/Spinner';
import { adminService } from '../../services/adminService';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.stats().then(({ data }) => setData(data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  const cards = [
    { label: 'Users', value: data.stats.users, icon: Users },
    { label: 'Posts', value: data.stats.posts, icon: FileText },
    { label: 'Comments', value: data.stats.comments, icon: MessageCircle }
  ];

  return (
    <section className="grid gap-6">
      <h1 className="text-3xl font-black">Platform statistics</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="panel">
            <Icon size={22} />
            <p className="mt-4 text-3xl font-black">{value}</p>
            <p className="text-sm font-semibold text-black/55 dark:text-white/55">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <List title="Recent posts" posts={data.recentPosts} />
        <List title="Popular posts" posts={data.popularPosts} />
      </div>
    </section>
  );
}

function List({ title, posts }) {
  return (
    <div className="panel">
      <h2 className="mb-4 text-xl font-black">{title}</h2>
      <div className="grid gap-3">
        {posts.map((post) => (
          <Link key={post._id} to={`/posts/${post.slug}`} className="rounded-md border border-black/10 p-3 hover:text-leaf dark:border-white/10">
            <p className="font-bold">{post.title}</p>
            <p className="text-xs text-black/50 dark:text-white/50">{post.author?.name} - {post.views} views</p>
          </Link>
        ))}
        {posts.length === 0 && <p className="text-sm">Nothing to show yet.</p>}
      </div>
    </div>
  );
}
