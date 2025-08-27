const mongoose=require('mongoose');
const validator=require('validator');
const bcrypt = require("bcrypt");
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate:[validator.isEmail, "Please enter a valid email"]
    },
    password:{
        type:String,
        required:[true, "Password is required"],
        minlength:[6, "Password must be atleast 6 characters"]
    },
})

//Hashing password before saving in db
userSchema.pre("save",async function (next) {
    const salt=await bcrypt.genSalt();
    this.password=await bcrypt.hash(this.password,salt);
    next();
})

const User=new mongoose.model("User",userSchema);
module.exports=User;
