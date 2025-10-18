const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema({
  name: String,
  age: Number,
  bankAccount: String,
  role: String,
  designation: String,
  contactNumber: { type: String, unique: true },
  email: String,
  date: String,
  purpose: String,
  address: String
});

module.exports = mongoose.model("Visitor", visitorSchema);
