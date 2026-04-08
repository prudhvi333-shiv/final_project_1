const express = require("express");
const { createUser, getOrCreateDemoUser } = require("../controllers/userController");

const router = express.Router();

router.post("/", createUser);
router.get("/demo", getOrCreateDemoUser);

module.exports = router;
