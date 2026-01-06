const mongoose = require("mongoose");
const { Schema } = mongoose;
const userList = new Schema({
  name: String,
  email: String,
  password: String,
  token: String,
});

module.exports = mongoose.model("users", userList);
