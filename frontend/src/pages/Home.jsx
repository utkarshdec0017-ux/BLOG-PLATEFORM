import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import Spinner from '../components/Spinner';
import { postService } from '../services/postService';

export default function Home() {
  const [recent, setRecent] = useState([]);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      postService.list({ limit: 3, sort: 'newest' }),
      postService.list({ limit: 3, sort: 'popular' })
    ])
      .then(([recentRes, popularRes]) => {
        setRecent(recentRes.data.posts);
        setPopular(popularRes.data.posts);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="grid gap-12">
      <section className="grid min-h-[360px] items-center gap-8 rounded-lg bg-skywash p-6 dark:bg-[#172a27] md:grid-cols-[1.2fr_0.8fr] md:p-10">
        <div>
          <p className="text-sm font-black uppercase text-coral">Full-stack stories</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight md:text-6xl">Inkline Blog</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-black/70 dark:text-white/75">
            A clean publishing platform for writers, readers, and admins with searchable posts, comments, image uploads, and role-based tools.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="btn-primary" to="/posts">Explore posts</Link>
            <Link className="btn-secondary" to="/posts/new">Write a post</Link>
          </div>
        </div>
        <div className="rounded-lg bg-white/70 p-5 shadow-soft dark:bg-white/10">
          <p className="text-sm font-bold uppercase text-black/55 dark:text-white/55">Popular now</p>
          <div className="mt-4 grid gap-3">
            {popular.map((post) => (
              <Link key={post._id} to={`/posts/${post.slug}`} className="rounded-md border border-black/10 bg-white p-3 text-sm font-bold hover:text-leaf dark:border-white/10 dark:bg-black/20">
                {post.title}
              </Link>
            ))}
            {popular.length === 0 && <p className="text-sm">No posts have been published yet.</p>}
          </div>
        </div>
      </section>
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-black">Recent posts</h2>
          <Link to="/posts" className="text-sm font-bold text-leaf">View all</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {recent.map((post) => <PostCard key={post._id} post={post} />)}
        </div>
      </section>
    </div>
  );
}
