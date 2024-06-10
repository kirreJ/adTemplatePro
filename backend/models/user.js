const mongoose = require("mongoose");
const userSchema = require("../schemas/User");

const user = mongoose.model("user", userSchema);

module.exports = user;
