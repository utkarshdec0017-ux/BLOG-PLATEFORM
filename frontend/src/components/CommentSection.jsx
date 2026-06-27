import { Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { commentService } from '../services/commentService';

export default function CommentSection({ postId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    commentService.byPost(postId).then(({ data }) => setComments(data.comments)).finally(() => setLoading(false));
  };

  useEffect(load, [postId]);

  const submit = async (event) => {
    event.preventDefault();
    if (content.trim().length < 2) return;
    try {
      const { data } = await commentService.create({ postId, content });
      setComments((items) => [data.comment, ...items]);
      setContent('');
      toast.success('Comment added');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not add comment');
    }
  };

  const remove = async (id) => {
    await commentService.remove(id);
    setComments((items) => items.filter((comment) => comment._id !== id));
    toast.success('Comment deleted');
  };

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-black">Comments</h2>
      {user ? (
        <form className="mt-4 grid gap-3" onSubmit={submit}>
          <textarea className="input min-h-28" value={content} onChange={(event) => setContent(event.target.value)} placeholder="Add your thoughts..." />
          <button className="btn-primary w-fit" disabled={content.trim().length < 2}>Add comment</button>
        </form>
      ) : (
        <p className="mt-4 text-sm">Please <Link className="font-bold text-leaf" to="/login">login</Link> to comment.</p>
      )}
      <div className="mt-6 grid gap-3">
        {loading && <p className="text-sm">Loading comments...</p>}
        {!loading && comments.length === 0 && <p className="text-sm text-black/60 dark:text-white/60">No comments yet.</p>}
        {comments.map((comment) => (
          <div key={comment._id} className="panel flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold">{comment.userId?.name}</p>
              <p className="mt-2 leading-7">{comment.content}</p>
              <p className="mt-2 text-xs text-black/50 dark:text-white/50">{new Date(comment.createdAt).toLocaleString()}</p>
            </div>
            {(user?.id === comment.userId?._id || user?.role === 'admin') && (
              <button className="btn-danger p-2" onClick={() => remove(comment._id)} aria-label="Delete comment">
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
