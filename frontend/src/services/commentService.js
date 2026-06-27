import api from './api';

export const commentService = {
  byPost: (postId) => api.get(`/comments/${postId}`),
  create: (payload) => api.post('/comments', payload),
  remove: (id) => api.delete(`/comments/${id}`)
};
