import express from 'express';
import { deleteAnyComment, deleteAnyPost, getAllPosts, getStats, getUsers } from '../controllers/adminController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, adminOnly);
router.get('/stats', getStats);
router.get('/users', getUsers);
router.get('/posts', getAllPosts);
router.delete('/post/:id', deleteAnyPost);
router.delete('/comment/:id', deleteAnyComment);

export default router;
