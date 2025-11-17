require("dotenv").config();
const express = require("express");
const app = express();
const DB = require("./db")
const cors = require("cors")
const router = require("./Routes/router")
const PORT = process.env.PORT || 8000;

// middlewares --
app.use(express.json())
app.use(cors())
app.use("/", router);


// DB connection --
DB();

app.get("/",(req,res)=>{
    res.send("hello world")
})

app.listen(PORT, ()=> console.log(`server is running on port ${PORT}`))