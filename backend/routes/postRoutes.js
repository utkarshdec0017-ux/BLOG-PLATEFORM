import express from 'express';
import { body } from 'express-validator';
import { createPost, deletePost, getPostById, getPosts, updatePost } from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

const postRules = [
  body('title').trim().isLength({ min: 3, max: 180 }).withMessage('Title must be 3-180 characters'),
  body('content').trim().isLength({ min: 20 }).withMessage('Content must be at least 20 characters')
];

router.get('/', getPosts);
router.get('/:id', getPostById);
router.post('/', protect, upload.single('imageFile'), postRules, validateRequest, createPost);
router.put('/:id', protect, upload.single('imageFile'), postRules, validateRequest, updatePost);
router.delete('/:id', protect, deletePost);

export default router;
