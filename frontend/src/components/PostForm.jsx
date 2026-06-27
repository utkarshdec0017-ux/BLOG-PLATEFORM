import { useState } from 'react';

export default function PostForm({ initial = {}, onSubmit, submitting }) {
  const [title, setTitle] = useState(initial.title || '');
  const [content, setContent] = useState(initial.content || '');
  const [image, setImage] = useState(initial.image || '');
  const [imageFile, setImageFile] = useState(null);
  const valid = title.trim().length >= 3 && content.trim().length >= 20;

  const submit = (event) => {
    event.preventDefault();
    if (!valid) return;
    onSubmit({ title, content, image, imageFile });
  };

  return (
    <form className="panel grid gap-5" onSubmit={submit}>
      <div>
        <label className="label" htmlFor="title">Title</label>
        <input id="title" className="input" value={title} onChange={(event) => setTitle(event.target.value)} minLength={3} required />
      </div>
      <div>
        <label className="label" htmlFor="content">Content</label>
        <textarea id="content" className="input min-h-[280px]" value={content} onChange={(event) => setContent(event.target.value)} minLength={20} required />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="imageFile">Upload image</label>
          <input id="imageFile" className="input" type="file" accept="image/*" onChange={(event) => setImageFile(event.target.files?.[0] || null)} />
        </div>
        <div>
          <label className="label" htmlFor="image">Or image URL</label>
          <input id="image" className="input" value={image} onChange={(event) => setImage(event.target.value)} />
        </div>
      </div>
      <button className="btn-primary w-fit" disabled={!valid || submitting}>{submitting ? 'Saving...' : 'Save post'}</button>
    </form>
  );
}
