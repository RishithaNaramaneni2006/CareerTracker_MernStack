const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const fail = (res, status, message) => res.status(status).json({ message });
const text = (value) => (typeof value === 'string' ? value.trim() : '');

// Send a login token and safe user details (never the password hash)
const strong = (p) => [/.{8,}/, /[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].every((r) => r.test(p));

const session = (user) => ({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: { name: user.name, email: user.email },
});

exports.register = async (req, res) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return fail(res, 400, 'Enter your name and a valid email');
  if (!strong(password)) return fail(res, 400, 'Choose a strong password');
  if (await User.exists({ email })) return fail(res, 409, 'This email is already registered');

  let user;
  try {
    user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  } catch (error) {
    if (error.code === 11000) return fail(res, 409, 'This email is already registered');
    throw error;
  }
  res.status(201).json(session(user));
};

exports.login = async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const user = await User.findOne({ email });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return fail(res, 401, 'Incorrect email or password');
  }
  res.json(session(user));
};

exports.changePassword = async (req, res) => {
  const { current, password } = req.body || {};
  const user = await User.findById(req.userId);
  if (!user || typeof current !== 'string' || !(await bcrypt.compare(current, user.password))) {
    return fail(res, 400, 'Current password is incorrect');
  }
  if (typeof password !== 'string' || !strong(password)) return fail(res, 400, 'Choose a strong password');
  user.password = await bcrypt.hash(password, 10);
  await user.save();
  res.json({ message: 'Password changed' });
};
