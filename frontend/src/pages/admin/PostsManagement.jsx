import { Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import Spinner from '../../components/Spinner';
import { adminService } from '../../services/adminService';

export default function PostsManagement() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminService.posts().then(({ data }) => setPosts(data.posts)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const remove = async (id) => {
    if (!confirm('Delete this post and its comments?')) return;
    await adminService.deletePost(id);
    setPosts((items) => items.filter((post) => post._id !== id));
    toast.success('Post deleted');
  };

  if (loading) return <Spinner />;

  return (
    <section className="grid gap-5">
      <h1 className="text-3xl font-black">Posts management</h1>
      <div className="grid gap-3">
        {posts.map((post) => (
          <div key={post._id} className="panel flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <Link className="text-lg font-black hover:text-leaf" to={`/posts/${post.slug}`}>{post.title}</Link>
              <p className="mt-1 text-sm text-black/55 dark:text-white/55">
                {post.author?.name} - {new Date(post.createdAt).toLocaleDateString()} - {post.views} views
              </p>
            </div>
            <button className="btn-danger w-fit" onClick={() => remove(post._id)}><Trash2 size={16} /> Delete</button>
          </div>
        ))}
        {posts.length === 0 && <div className="panel text-center">No posts yet.</div>}
      </div>
    </section>
  );
}
