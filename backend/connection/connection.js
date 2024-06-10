const mongoose = require("mongoose");
class Connection {
  connectServer(app) {
    app.listen(process.env.PORT || 8000, (err) => {
      err ? console.log(err) : console.log("Server Created");
    });
  }

  async connectDb() {
    try {
      let connection = await mongoose.connect(
        "mongodb+srv://andre:andre@cluster0.u5yn2wi.mongodb.net/?retryWrites=true&w=majority"
      );

      console.log(connection.connection.host);
    } catch (err) {
      console.log(err);
    }
  }
}

const connection = new Connection();

module.exports = connection;
