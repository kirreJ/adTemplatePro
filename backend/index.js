const express = require("express");
const connection = require("./connection/connection");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

// routers
const userRouter = require("./routers/User");

// connection db
connection.connectDb();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(userRouter);

// connect server
connection.connectServer(app);
