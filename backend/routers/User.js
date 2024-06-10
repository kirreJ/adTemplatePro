const express = require("express");

// constrollers
const { registerUser, loginUser, userExist } = require("../controllers/User");

const router = express.Router();

router.route("/api/user/register").post(registerUser);
router.route("/api/user/login").post(loginUser);
router.route("/api/user/exist").post(userExist);

module.exports = router;
