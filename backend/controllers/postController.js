import mongoose from 'mongoose';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import { createUniqueSlug } from '../utils/slug.js';

const imageUrl = (req) => (req.file ? `/uploads/${req.file.filename}` : req.body.image || '');

export const getPosts = async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 6, 1), 30);
  const search = req.query.search?.trim();
  const filter = search ? { title: { $regex: search, $options: 'i' } } : {};
  const sort = req.query.sort === 'popular' ? { views: -1, createdAt: -1 } : { createdAt: -1 };

  const [posts, total] = await Promise.all([
    Post.find(filter)
      .populate('author', 'name email role')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit),
    Post.countDocuments(filter)
  ]);

  res.json({ posts, page, pages: Math.ceil(total / limit), total });
};

export const getPostById = async (req, res) => {
  const { id } = req.params;
  const query = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id };
  const post = await Post.findOneAndUpdate(query, { $inc: { views: 1 } }, { new: true }).populate(
    'author',
    'name email role'
  );
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json({ post });
};

export const createPost = async (req, res) => {
  const { title, content } = req.body;
  const post = await Post.create({
    title,
    content,
    slug: await createUniqueSlug(title),
    image: imageUrl(req),
    author: req.user._id
  });
  await post.populate('author', 'name email role');
  res.status(201).json({ post });
};

export const updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'You can edit only your own posts' });
  }

  const titleChanged = req.body.title && req.body.title !== post.title;
  post.title = req.body.title ?? post.title;
  post.content = req.body.content ?? post.content;
  if (titleChanged) post.slug = await createUniqueSlug(req.body.title, post._id);
  const nextImage = imageUrl(req);
  if (nextImage) post.image = nextImage;
  await post.save();
  await post.populate('author', 'name email role');
  res.json({ post });
};

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'You can delete only your own posts' });
  }

  await Comment.deleteMany({ postId: post._id });
  await post.deleteOne();
  res.json({ message: 'Post deleted' });
};
