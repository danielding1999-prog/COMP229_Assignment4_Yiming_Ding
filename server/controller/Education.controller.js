import { Education } from "../models/portfolio.model.js";

// creating a Education form submission
const create = async (req, res) => {
  const education = new Education(req.body);
  try {
    await education.save();
    return res.status(201).json(education);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const list = async (req, res) => {
  try {
    let education = await Education.find({}).lean();
    res.json(education);
  } catch (err) {
    return res.status(400).json({
      error: "Error retrieving Education",
    });
  }
};

const educationByID = async (req, res, next, id) => {
  try {
    let education = await Education.findById(id);
    if (!education)
      return res.status(400).json({
        error: "Education not found",
      });
    req.profile = education;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve Education",
    });
  }
};

const read = (req, res) => {
  return res.json(req.profile);
};

const update = async (req, res) => {
  try {
    let education = req.profile;
    if (req.body.title) education.title = req.body.title;
    if (req.body.institution !== undefined) education.institution = req.body.institution;
    if (req.body.completion !== undefined) education.completion = req.body.completion || null;
    if (req.body.description !== undefined) education.description = req.body.description;
    await education.save();
    res.json(education);
  } catch (err) {
    console.error('Could not update education:', err);
    return res.status(400).json({
      error: err.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    let education = req.profile;
    let deletedEducation = await education.deleteOne();
    res.json(deletedEducation);
  } catch (err) {
    console.error('Could not delete education:', err);
    return res.status(400).json({
      error: err.message,
    });
  }
};

const removeAll = async (req, res) => {
  try {
    let deletedEducation = await Education.deleteMany({});
    res.json(deletedEducation);
  } catch (err) {
    console.error('Could not delete education records:', err);
    return res.status(400).json({
      error: err.message,
    });
  }
}

// export default { create, userByID, read, list, remove, update };
export default { create, list, educationByID, read, update, remove, removeAll };