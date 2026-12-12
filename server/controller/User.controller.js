import User from "../models/user.model.js";
const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

const create = async (req, res) => {
  try {
    const user = new User({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      role: 'user'
    });
    await user.save();
    return res.status(201).json({ user: publicUser(user) });
  } catch (err) {
    return res.status(400).json({
      error: err.code === 11000 ? 'An account with this email already exists.' : err.message
    });
  }
};

const list = async (req, res) => {
  try {
    const users = await User.find({}).select('name email role created updated').lean();
    res.json(users);
  } catch (err) {
    return res.status(400).json({
      error: "Error retrieving users",
    });
  }
};

const userByID = async (req, res, next, id) => {
  try {
    let user = await User.findById(id);
    if (!user)
      return res.status(400).json({
        error: "user not found",
      });
    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve user",
    });
  }
};

const read = (req, res) => {
  return res.json(publicUser(req.profile));
};

const update = async (req, res) => {
  try {
    let user = req.profile;
    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.email !== undefined) user.email = req.body.email;
    if (req.body.password) user.password = req.body.password;
    if (req.body.role !== undefined && req.auth.role === 'admin') user.role = req.body.role;
    await user.save();
    res.json(publicUser(user));
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    let user = req.profile;
    let deleteduser = await user.deleteOne();
    res.json(deleteduser);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const removeAll = async (req, res) => {
  try {
    let deleteduser = await User.deleteMany({});
    res.json(deleteduser);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export default { create, list, userByID, read, update, remove, removeAll };