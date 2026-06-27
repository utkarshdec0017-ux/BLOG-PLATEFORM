import Comment from '../models/Comment.js';
import Post from '../models/Post.js';

export const getCommentsByPost = async (req, res) => {
  const comments = await Comment.find({ postId: req.params.postId })
    .populate('userId', 'name email role')
    .sort({ createdAt: -1 });
  res.json({ comments });
};

export const addComment = async (req, res) => {
  const post = await Post.findById(req.body.postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const comment = await Comment.create({
    content: req.body.content,
    postId: req.body.postId,
    userId: req.user._id
  });
  await comment.populate('userId', 'name email role');
  res.status(201).json({ comment });
};

export const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  if (comment.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'You can delete only your own comments' });
  }
  await comment.deleteOne();
  res.json({ message: 'Comment deleted' });
};
