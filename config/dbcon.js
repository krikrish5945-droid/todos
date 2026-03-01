const mongoose = require("mongoose");

const conectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/to do");
    console.log("mongodb is connectesd");
  } catch (error) {
    console.log("connection is faild");
    process.exit(1);
  }
};

module.exports = conectDB;


