const bycrypt = require("bcrypt");

const HashPassword = async (passwordPlain) => {
  const saltRounds = 10;
  const salt = await bycrypt.genSalt(saltRounds);
  const hashpass = await bycrypt.hash(passwordPlain, salt);
  return hashpass;
};

module.exports = HashPassword;
