const express = require("express");
const cors = require("cors");
const users = require("./sample.json");

//this is server
const app= express()

// ✅ allow React frontend (http://localhost:5173) to access API
app.use(cors({
  origin: "http://localhost:5173",
  methods:["GET","POST","PATCH","DELETE"],
}));

// we need port to run the server    
const port = 8000;

// display all users
app.get("/users",(req,res)=>{
    return res.json(users)
})

// for starting the server
app.listen(port,(err)=>{
    console.log(`App is running in ${port}`)
})
