const express = require("express");
const {
  createCodeSnippet,
  getCodeSnippet,
  updateCodeSnippet,
} = require("../controller/codeController");
const router = express.Router();

router.route("/").post(createCodeSnippet);
router.route("/:id").get(getCodeSnippet).patch(updateCodeSnippet);

module.exports = router;
