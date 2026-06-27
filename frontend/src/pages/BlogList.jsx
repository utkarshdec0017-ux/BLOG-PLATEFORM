import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';
import { postService } from '../services/postService';

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    postService
      .list({ page, limit: 6, search, sort: 'newest' })
      .then(({ data }) => {
        setPosts(data.posts);
        setPages(data.pages || 1);
      })
      .finally(() => setLoading(false));
  }, [page, search]);

  const submit = (event) => {
    event.preventDefault();
    setPage(1);
    setSearch(query);
  };

  return (
    <section>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl font-black">All posts</h1>
          <p className="mt-2 text-black/65 dark:text-white/65">Search by title and browse newest articles first.</p>
        </div>
        <form className="flex gap-2" onSubmit={submit}>
          <input className="input min-w-0 md:w-72" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title" />
          <button className="btn-primary" aria-label="Search"><Search size={16} /></button>
        </form>
      </div>
      {loading ? <Spinner /> : (
        <>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => <PostCard key={post._id} post={post} />)}
          </div>
          {posts.length === 0 && <div className="panel text-center">No posts found.</div>}
          <Pagination page={page} pages={pages} onPage={setPage} />
        </>
      )}
    </section>
  );
}
