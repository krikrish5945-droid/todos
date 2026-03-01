const express = require("express");
const app = express();
const conectDB = require("./config/dbcon");
app.use(express.json());


app.use("/api/todo", require("./routes/todoRoutes"));

app.listen(5000, () => {
  console.log("server is running");
});

conectDB();   

 
