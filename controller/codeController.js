const codeModel = require("../models/codeModel");

exports.createCodeSnippet = async (req, res) => {
  const data = await codeModel.create(req.body);
  res.status(201).json({
    data,
  });
};

exports.getCodeSnippet = async (req, res) => {
  const { id } = req.params;
  const data = await codeModel.findOne({ codeId: id });
  if (!data) {
    res.status(404).json({ message: "Code snippet not found" });
    return;
  }
  res.status(200).json({
    data,
  });
};

exports.updateCodeSnippet = async (req, res) => {
  const { id } = req.params;
  const data = await codeModel.findOneAndUpdate({ codeId: id }, req.body, {
    new: true,
  });
  if (!data) {
    res.status(404).json({ message: "Code snippet not found" });
    return;
  }
  res.status(200).json({
    data,
  });
};
