import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import { expressjwt } from 'express-jwt';
import config from './../../client/config/config.js';

const signin = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email?.trim().toLowerCase() });
    
    if (!user || !req.body.password || !user.authenticate(req.body.password)) {
      return res.status(401).send({ error: "Email and password don't match." });
    }
    if (user.isModified('hashed_password')) await user.save();

    const token = jwt.sign(
      { _id: user._id.toString(), role: user.role },
      config.jwtSecret,
      { expiresIn: '8h' }
    );

    return res.json({
      token,
      user: {
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Sign-in failed:', err);
    return res.status(500).json({ error: "Could not sign in" });
  }
};

const signout = (req, res) => {
  res.clearCookie("t");
  return res.status(200).json({
    message: "Signed out successfully"
  });
};

const requireSignin = expressjwt({
  secret: config.jwtSecret || 'jwt-secret-not-configured',
  algorithms: ["HS256"],
  getToken: (req) => {
    const authorization = req.headers.authorization;
    if (authorization && authorization.startsWith('Bearer ')) {
      return authorization.slice(7);
    }
    return req.cookies?.t;
  }
});

const requireAdmin = (req, res, next) => {
  if (req.auth?.role !== 'admin') {
    return res.status(403).json({
      error: "Administrator access is required."
    });
  }
  next();
};

const hasAuthorization = (req, res, next) => {
  const isOwner = req.profile?._id.toString() === req.auth?._id;
  if (!isOwner && req.auth?.role !== 'admin') {
    return res.status(403).json({ error: 'You are not authorized to modify this user.' });
  }
  next();
};

export default { 
  signin, 
  signout, 
  requireSignin, 
  requireAdmin,
  hasAuthorization
};