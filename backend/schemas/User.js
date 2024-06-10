const mongoose = require("mongoose");

const { Schema } = mongoose;

const userSchema = Schema({
  email: {
    type: String,
  },
  password: {
    type: String,
  },
});

module.exports = userSchema;
