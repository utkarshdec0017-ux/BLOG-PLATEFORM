import slugify from 'slugify';
import Post from '../models/Post.js';

export const createUniqueSlug = async (title, existingPostId = null) => {
  const base = slugify(title, { lower: true, strict: true, trim: true }) || 'post';
  let slug = base;
  let counter = 2;

  while (true) {
    const query = { slug };
    if (existingPostId) query._id = { $ne: existingPostId };
    const exists = await Post.exists(query);
    if (!exists) return slug;
    slug = `${base}-${counter}`;
    counter += 1;
  }
};
