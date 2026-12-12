import mongoose from 'mongoose';
// const mongoose = require('mongoose');
import crypto from 'crypto';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: 'Name is required'
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    unique: 'Email already exists',
    match: [/.+\@.+\..+/, 'Please fill a valid email address'],
    required: 'Email is required'
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
    required: true
  },
  created: {
    type: Date,
    default: Date.now
  },
  updated: {
    type: Date,
    default: Date.now
  },
  hashed_password: {
    type: String,
    required: 'Password is required'
  },
  salt: String
});

UserSchema.virtual('password')
  .set(function(password) {
    this._password = password;
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
  })
  .get(function() {
    return this._password;
  });

UserSchema.path('hashed_password').validate(function(v) {
  if (this._password && this._password.length < 8) {
    this.invalidate('password', 'Password must be at least 8 characters.');
  }
  if (this.isNew && !this._password) {
    this.invalidate('password', 'Password is required');
  }
}, null);

UserSchema.methods = {
  authenticate: function(plainText) {
    if (!plainText || !this.salt) return false;
    if (this.encryptPassword(plainText) === this.hashed_password) return true;

    const legacyHash = crypto.createHmac('sha1', this.salt).update(plainText).digest('hex');
    if (legacyHash !== this.hashed_password) return false;

    this.password = plainText;
    return true;
  },
  encryptPassword: function(password) {
    if (!password) return '';
    return crypto.scryptSync(password, this.salt, 64).toString('hex');
  },
  makeSalt: function() {
    return crypto.randomBytes(16).toString('hex');
  }
};

const User = mongoose.model('User', UserSchema);
export default User;