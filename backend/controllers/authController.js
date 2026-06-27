import User from '../models/User.js';
import { sendTokenCookie, signToken } from '../utils/generateToken.js';

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt
});

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: 'Email is already registered' });

  const user = await User.create({ name, email, password });
  const token = signToken(user._id);
  sendTokenCookie(res, token);
  res.status(201).json({ user: publicUser(user) });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = signToken(user._id);
  sendTokenCookie(res, token);
  res.json({ user: publicUser(user) });
};

export const profile = async (req, res) => {
  res.json({ user: publicUser(req.user) });
};

export const logout = (_req, res) => {
  res.clearCookie('jwt');
  res.json({ message: 'Logged out' });
};
