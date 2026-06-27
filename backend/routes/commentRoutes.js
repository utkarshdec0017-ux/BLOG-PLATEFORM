import express from 'express';
import { body } from 'express-validator';
import { addComment, deleteComment, getCommentsByPost } from '../controllers/commentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.get('/:postId', getCommentsByPost);
router.post(
  '/',
  protect,
  [
    body('postId').isMongoId().withMessage('A valid postId is required'),
    body('content').trim().isLength({ min: 2, max: 1000 }).withMessage('Comment must be 2-1000 characters')
  ],
  validateRequest,
  addComment
);
router.delete('/:id', protect, deleteComment);

export default router;
