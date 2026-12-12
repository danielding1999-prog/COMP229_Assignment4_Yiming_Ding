import { Project } from "../models/portfolio.model.js";

// creating a Project form submission
const create = async (req, res) => {
  const project = new Project(req.body);
  try {
    await project.save();
    return res.status(201).json(project);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const list = async (req, res) => {
  try {
    let project = await Project.find({}).lean();
    res.json(project);
  } catch (err) {
    return res.status(400).json({
      error: "Error retrieving Project",
    });
  }
};

const projectByID = async (req, res, next, id) => {
  try {
    let project = await Project.findById(id);
    if (!project)
      return res.status(400).json({
        error: "Project not found",
      });
    req.profile = project;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve Project",
    });
  }
};

const read = (req, res) => {
  return res.json(req.profile);
};

const update = async (req, res) => {
  try {
    let project = req.profile;
    if (req.body.title) project.title = req.body.title;
    if (req.body.completion !== undefined) project.completion = req.body.completion || null;
    if (req.body.description !== undefined) project.description = req.body.description;
    await project.save();
    res.json(project);
  } catch (err) {
    console.error('Could not update project:', err);
    return res.status(400).json({
      error: err.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    let project = req.profile;
    let deletedProject = await project.deleteOne();
    res.json(deletedProject);
  } catch (err) {
    console.error('Could not delete project:', err);
    return res.status(400).json({
      error: err.message,
    });
  }
};

const removeAll = async (req, res) => {
  try {
    let deletedProject = await Project.deleteMany({});
    res.json(deletedProject);
  } catch (err) {
    console.error('Could not delete projects:', err);
    return res.status(400).json({
      error: err.message,
    });
  }
}

// export default { create, userByID, read, list, remove, update };
export default { create, list, projectByID, read, update, remove, removeAll };