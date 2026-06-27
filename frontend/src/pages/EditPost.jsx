import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import PostForm from '../components/PostForm';
import Spinner from '../components/Spinner';
import { postService } from '../services/postService';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    postService.single(id).then(({ data }) => setPost(data.post)).finally(() => setLoading(false));
  }, [id]);

  const submit = async (payload) => {
    setSubmitting(true);
    try {
      const { data } = await postService.update(post._id, payload);
      toast.success('Post updated');
      navigate(`/posts/${data.post.slug}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update post');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner />;
  return (
    <section className="mx-auto max-w-4xl">
      <h1 className="mb-5 text-3xl font-black">Edit post</h1>
      <PostForm initial={post} onSubmit={submit} submitting={submitting} />
    </section>
  );
}
