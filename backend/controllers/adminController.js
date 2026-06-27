import User from '../models/User.js';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';

export const getUsers = async (_req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json({ users });
};

export const getAllPosts = async (_req, res) => {
  const posts = await Post.find().populate('author', 'name email role').sort({ createdAt: -1 });
  res.json({ posts });
};

export const deleteAnyPost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  await Comment.deleteMany({ postId: post._id });
  await post.deleteOne();
  res.json({ message: 'Post deleted by admin' });
};

export const deleteAnyComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  await comment.deleteOne();
  res.json({ message: 'Comment deleted by admin' });
};

export const getStats = async (_req, res) => {
  const [users, posts, comments, recentPosts, popularPosts] = await Promise.all([
    User.countDocuments(),
    Post.countDocuments(),
    Comment.countDocuments(),
    Post.find().sort({ createdAt: -1 }).limit(5).populate('author', 'name'),
    Post.find().sort({ views: -1, createdAt: -1 }).limit(5).populate('author', 'name')
  ]);
  res.json({ stats: { users, posts, comments }, recentPosts, popularPosts });
};
