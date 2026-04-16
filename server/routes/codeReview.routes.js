const express = require("express");
const { submitCodeForReview } = require("../controllers/codeReview.controller");

const router = express.Router();

router.post("/review", submitCodeForReview);

module.exports = router;
