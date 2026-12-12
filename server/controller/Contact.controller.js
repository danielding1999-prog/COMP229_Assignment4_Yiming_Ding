import { Contact } from "../models/portfolio.model.js";

// creating a contact form submission
const create = async (req, res) => {
  const { firstname, lastname, email, message } = req.body;
  if (![firstname, lastname, email, message].every((value) => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ error: 'First name, last name, email, and message are required.' });
  }
  const contact = new Contact({
    firstname: firstname.trim(),
    lastname: lastname.trim(),
    email: email.trim(),
    message: message.trim()
  });
  try {
    await contact.save();
    return res.status(201).json({ message: "Successfully submitted contact form!" });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const list = async (req, res) => {
  try {
    let contacts = await Contact.find({}).lean();
    res.json(contacts);
  } catch (err) {
    return res.status(400).json({
      error: "Error retrieving contacts",
    });
  }
};

const contactByID = async (req, res, next, id) => {
  try {
    let contact = await Contact.findById(id);
    if (!contact)
      return res.status(400).json({
        error: "Contact not found",
      });
    req.profile = contact;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve contact",
    });
  }
};

const read = (req, res) => {
  return res.json(req.profile);
};

const update = async (req, res) => {
  try {
    let contact = req.profile;
    if (req.body.firstname) contact.firstname = req.body.firstname;
    if (req.body.lastname) contact.lastname = req.body.lastname;
    if (req.body.email) contact.email = req.body.email;
    if (req.body.message !== undefined) contact.message = req.body.message;
    await contact.save();
    res.json(contact);
  } catch (err) {
    console.error('Could not update contact:', err);
    return res.status(400).json({
      error: err.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    let contact = req.profile;
    let deletedContact = await contact.deleteOne();
    res.json(deletedContact);
  } catch (err) {
    console.error('Could not delete contact:', err);
    return res.status(400).json({
      error: err.message,
    });
    
  }
};

const removeAll = async (req, res) => {
  try {
    let deletedContact = await Contact.deleteMany({});
    res.json(deletedContact);
  } catch (err) {
    console.error('Could not delete contacts:', err);
    return res.status(400).json({
      error: err.message,
    });
  }
}

// export default { create, userByID, read, list, remove, update };
export default { create, list, contactByID, read, update, remove, removeAll };