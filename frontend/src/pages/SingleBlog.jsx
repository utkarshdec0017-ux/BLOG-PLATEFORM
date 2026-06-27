import { Edit, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CommentSection from '../components/CommentSection';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { assetUrl } from '../services/api';
import { postService } from '../services/postService';

export default function SingleBlog() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    postService.single(slug).then(({ data }) => setPost(data.post)).finally(() => setLoading(false));
  }, [slug]);

  const canManage = user && post && (user.id === post.author?._id || user.role === 'admin');
  const remove = async () => {
    if (!confirm('Delete this post?')) return;
    await postService.remove(post._id);
    toast.success('Post deleted');
    navigate('/posts');
  };

  if (loading) return <Spinner />;
  if (!post) return <div className="panel">Post not found.</div>;

  return (
    <article className="mx-auto max-w-4xl">
      {post.image && <img src={assetUrl(post.image)} alt={post.title} className="mb-8 max-h-[460px] w-full rounded-lg object-cover" />}
      <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-black/55 dark:text-white/55">
        <span>{post.author?.name}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        <span>{post.views} views</span>
      </div>
      <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <h1 className="text-4xl font-black leading-tight md:text-5xl">{post.title}</h1>
        {canManage && (
          <div className="flex gap-2">
            <Link className="btn-secondary" to={`/posts/${post._id}/edit`}><Edit size={16} /> Edit</Link>
            <button className="btn-danger" onClick={remove}><Trash2 size={16} /> Delete</button>
          </div>
        )}
      </div>
      <div className="prose-blog mt-8 text-lg">
        {post.content.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
      <CommentSection postId={post._id} />
    </article>
  );
}
