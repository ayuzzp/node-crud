const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const bodyparser = require("body-parser");
const StuRoute = require("./routes/stuRoute");

const PORT = 5000;

mongoose.connect("mongodb+srv://ayush:ayush2003@ayush-crud.ac3vzll.mongodb.net/ayush?retryWrites=true&w=majority&appName=ayush-crud")
  .then(() => console.log("DB connected!!!"))

app.use(cors());
app.use(bodyparser.urlencoded({ extended: true }));
app.use(bodyparser.json());

app.use("/students", StuRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
