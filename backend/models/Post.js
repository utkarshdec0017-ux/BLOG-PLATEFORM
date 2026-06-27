import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3, maxlength: 180 },
    slug: { type: String, required: true, unique: true, index: true },
    content: { type: String, required: true, minlength: 20 },
    image: { type: String, default: '' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    views: { type: Number, default: 0 }
  },
  { timestamps: true }
);

postSchema.index({ title: 'text', content: 'text' });

export default mongoose.model('Post', postSchema);
