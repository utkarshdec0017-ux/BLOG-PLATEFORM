import { Calendar, Eye, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../services/api';

export default function PostCard({ post }) {
  return (
    <article className="panel overflow-hidden p-0">
      {post.image && <img src={assetUrl(post.image)} alt={post.title} className="h-48 w-full object-cover" />}
      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-3 text-xs font-semibold uppercase text-black/55 dark:text-white/55">
          <span className="inline-flex items-center gap-1"><User size={14} /> {post.author?.name || 'Author'}</span>
          <span className="inline-flex items-center gap-1"><Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString()}</span>
          <span className="inline-flex items-center gap-1"><Eye size={14} /> {post.views || 0}</span>
        </div>
        <Link to={`/posts/${post.slug || post._id}`} className="line-clamp-2 text-xl font-black hover:text-leaf">
          {post.title}
        </Link>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-black/70 dark:text-white/70">{post.content}</p>
        <Link to={`/posts/${post.slug || post._id}`} className="mt-4 inline-flex text-sm font-bold text-leaf dark:text-[#8dd7a8]">
          Read article
        </Link>
      </div>
    </article>
  );
}
