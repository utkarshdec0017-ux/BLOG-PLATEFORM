import api from './api';

export const adminService = {
  stats: () => api.get('/admin/stats'),
  users: () => api.get('/admin/users'),
  posts: () => api.get('/admin/posts'),
  deletePost: (id) => api.delete(`/admin/post/${id}`),
  deleteComment: (id) => api.delete(`/admin/comment/${id}`)
};
