const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userSchema = require("./model/userSchema");
const nodemailerFn = require("./helpers/emailConfig");
const testMiddleware = require("./middleware/testMiddleware");
const app = express();
const port = 3000;
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://niaz:niazulalam@cluster1.rdxyjsh.mongodb.net/userinfo?appName=Cluster1"
  )
  .then(() => console.log("Connected Database"));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.post("/user", (req, res) => {
  const { name, email, password } = req.body;
  const token = jwt.sign({id: email}, "niaz")
  console.log(req.body);
  bcrypt.hash(password, 10, (err, hash) => {
    const user = new userSchema({
      name: name,
      email: email,
      password: hash,
      token: token
    });
    user.save();
    nodemailerFn(email);
  });
  res.send("Data Send");
});

app.get('/user', testMiddleware, async (req, res) => {
  const users = await userSchema.find({})
  res.send(users)
})


app.listen(port, () => {
  console.log("Connected");
});
