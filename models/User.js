const mongoose = require("mongoose");

// Describes a registered user in the database.
// The password is saved as a bcrypt hash, never as plain text.
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
});

module.exports = mongoose.model("User", userSchema);