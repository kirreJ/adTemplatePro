const user = require("../models/user");
const jwt = require("jsonwebtoken");
const ComparePassword = require("../util/ComparePassword");
const HashPassword = require("../util/HashPassword");

const registerUser = async (req, res) => {
  try {
    const userchecker = await user.findOne({ email: req.body.email });

    if (userchecker) {
      res.send(`User Already Registered`);
      return;
    }
    const password = await HashPassword(req.body.password);
    const userDb = new user({
      email: req.body.email,
      password: password,
    });
    await userDb.save();
    res.send(`User Registered Successfully`);
  } catch (err) {
    res.send(err);
  }
};

const loginUser = async (req, res) => {
  try {
    const userDb = await user.findOne({
      email: req.body.email,
    });

    if (!userDb) {
      res.status(400).send("Email/Password Incorrect");
      return;
    }

    const password = await ComparePassword(userDb.password, req.body.password);

    if (!password) {
      res.status(400).send("Email/Password Incorrect");
      return;
    }

    const token = jwt.sign(
      {
        _id: userDb._id,
        email: userDb.email,
      },
      process.env.SECRET
    );

    res.send(token);
  } catch (err) {
    res.send(err);
  }
};

const userExist = async (req, res) => {
  try {
    jwt.verify(
      req.body.token,
      process.env.SECRET,
      async function (err, decoded) {
        if (err) {
          res.status(404).send("User Not Found");
          return;
        }

        const userDb = await user.findOne({
          email: decoded["email"],
        });

        if (!userDb) {
          res.status(400).send("User with this email is not registered");
          return;
        }

        const token = jwt.sign(
          {
            _id: userDb._id,
            email: userDb.email,
          },
          process.env.SECRET
        );

        res.send({
          token: token,
          data: userDb,
        });
      }
    );
  } catch (err) {
    res.send(err);
  }
};

module.exports = {
  registerUser,
  loginUser,
  userExist,
};
