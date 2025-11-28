const mongoose = require("mongoose");

const NotesSchema = new mongoose.Schema({
  name: {
    title: String,
    required: true
  },
  email: {
    desc: String,
    required: true,
  },
  tags: {
    type: String,
    default: "General"
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('notes', NotesSchema);