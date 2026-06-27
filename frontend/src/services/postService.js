import api from './api';

const toFormData = (data) => {
  const form = new FormData();
  form.append('title', data.title);
  form.append('content', data.content);
  if (data.imageFile) form.append('imageFile', data.imageFile);
  if (data.image) form.append('image', data.image);
  return form;
};

export const postService = {
  list: (params) => api.get('/posts', { params }),
  single: (idOrSlug) => api.get(`/posts/${idOrSlug}`),
  create: (payload) => api.post('/posts', toFormData(payload)),
  update: (id, payload) => api.put(`/posts/${id}`, toFormData(payload)),
  remove: (id) => api.delete(`/posts/${id}`)
};
