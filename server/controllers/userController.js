const userModel = require("../models/User")
const bcrypt= require('bcrypt')
const jwt = require('jsonwebtoken')
const carModel = require('../models/Car')

const generateToken= (userId) =>{
    const payload=userId
    return jwt.sign(payload,process.env.JWT_SECRET)

}

module.exports.userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 8) {
      return res.json({ success: false, message: 'Fill all the fields (password must be at least 8 chars)' });
    }

    const userExist = await userModel.findOne({ email });
    if (userExist) {
      return res.json({ success: false, message: 'User already exists' });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({ name, email, password: hashPassword });

    const token = generateToken(user._id.toString());

    res.json({ success: true, token });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: 'Something went wrong' });
  }
};

module.exports.loginUser= async(req,res)=>{
    try{
        const {email,password}=req.body

        const user=await userModel.findOne({email})
        if(!user){
            return res.json({succes:false,message:"User not found"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.json({success:false,message:'Invaild Credentials'})
        }
        const token =generateToken(user._id.toString())
        res.json({success:true,token})

    }
    catch(error){

    }
}


module.exports.getUserData= async(req,res)=>{
    try{
        const {user}= req;
        res.json({success:true,user})

    }
    catch(error){
        console.log(error.message);
        res.json({success:false,message:error.message})
        

    }
}



module.exports.getCars = async (req, res) => {
  try {
    const cars = await carModel.find({ isAvailable: true });
    res.json({ success: true, cars }); // ✅ fixed
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};