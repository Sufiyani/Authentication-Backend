require("dotenv").config();

const express=require('express');
const app=express();
const mongoose=require('mongoose');
const authRoutes=require("./routes/auth")
//Middleware
app.use(express.json());
const PORT=3000;
const db=process.env.DBURI;

app.get("/",(req,res)=>{
    res.send("Server is running")
});



mongoose.connect(db)
  .then(()=>{
    console.log("Connected to MongoDb");
    app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`);
    });
  }).catch((err)=>{
    console.log("Failed to connect",err.message);
    
  })
  app.use(authRoutes)