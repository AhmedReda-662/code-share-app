const mongoose = require("mongoose");

const codeSchema = new mongoose.Schema(
  {
    code: { type: String, required: true },
    language: { type: String, required: true },
    codeId: { type: String, required: true, unique: true },
    url: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Code-Snippet", codeSchema);
