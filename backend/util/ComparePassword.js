const bycrypt = require("bcrypt");

const ComparePassword = async (hashpass, passwordPlain) => {
  const passwordChecker = await bycrypt.compare(passwordPlain, hashpass);
  return passwordChecker;
};

module.exports = ComparePassword;
