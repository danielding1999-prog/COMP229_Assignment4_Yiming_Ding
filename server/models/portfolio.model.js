import mongoose from 'mongoose';

// I. Contacts Schema
const contactSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, match: [/.+\@.+\..+/, 'Please fill a valid email address'] },
  message: { type: String, required: true }
}, { timestamps: true });

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completion: { type: Date },
  description: { type: String }
}, { timestamps: true });

const educationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  institution: { type: String, required: true },
  completion: { type: Date },
  description: { type: String }
}, { timestamps: true });


export const Contact = mongoose.model('Contact', contactSchema);
export const Project = mongoose.model('Project', projectSchema);
export const Education = mongoose.model('Education', educationSchema);
export default { Contact, Project, Education };