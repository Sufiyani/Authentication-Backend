const User=require("../model/UserSchema");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcrypt");

const createUser=async(req,res)=>{
    try{
        //check if email already exists
        const existingUser=await User.findOne({email:req.body.email})
        if(existingUser){
            return res.status(400).json({errors:{email:"Email already exists"}})
        }
         //create user in db
        const user=await User.create(req.body);

        //generate a token
        const token=jwt.sign({user:user.id,email:user.email},process.env.JWT_SECRET,{
            expiresIn: "1d",
        })
        res.status(201).json({
            user:{
                id:user._id,
                email:user.email,
                password:user.password,
            },
            token
        })
            
        }
        catch(error){
            res.status(500).json({message: "Signup is failed"})
        }
    }
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      user: {
        id: user._id,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Login failed" });
  }
};

module.exports = { createUser, loginUser };
