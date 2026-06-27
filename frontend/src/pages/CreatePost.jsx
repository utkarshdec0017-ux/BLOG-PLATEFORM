import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { postService } from '../services/postService';

export default function CreatePost() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const submit = async (payload) => {
    setSubmitting(true);
    try {
      const { data } = await postService.create(payload);
      toast.success('Post published');
      navigate(`/posts/${data.post.slug}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not create post');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl">
      <h1 className="mb-5 text-3xl font-black">Create post</h1>
      <PostForm onSubmit={submit} submitting={submitting} />
    </section>
  );
}
