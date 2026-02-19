import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { generateAccessToken, generateRefreshToken, } from "../utils/token.js";

//Register
export const register = async (req, res) => {
    const{name,email,password} = req.body;
    const userExist = await User.findOne({email});
    if(userExist){
        return res.status(400).json({message:"User already exist"});
    }
    const hashedpassword = await bcrypt.hash(password,10);
    const user = await User.create({name ,email ,password:hashedpassword});
    res.status(201).json({message:"User created successfully",user});
}

//login
export const login = async (req, res) => {
    const{email,password} = req.body;
      const user = await User.findOne({email});
      if(!user){
         return res.status(400).json({message:"invalid credentials"});
      }
      const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
         return res.status(400).json({message:"invalid credentials"});
      }
      const accessToken = generateAccessToken(user._id);
      const refreshToken = generateRefreshToken(user._id);

      user.refreshToken = refreshToken;
      await user.save();
      res.json({accessToken,
        refreshToken,
        user:{
            id:user._id,
            name:user.name,
            email:user.email
        }
      }); 
};

//refresh token
export const refreshToken = async (req, res) => {
    const{refreshToken} = req.body;
    if(!refreshToken){
        return res.status(401).json({message:"Unauthorized"});
    }
     const user = await User.findOne({refreshToken});
      if(!user){
         return res.status(400).json({message:"no user found"});
      }
      jwt.verify(refreshToken, process.env.REFERESH_JWT_SECRET, (err, decoded) => {
        if(err){
            return res.status(403).json({message:"not valid refresh token"});
        }
        const newAccessToken = generateAccessToken(user._id);
        res.json({accessToken:newAccessToken});
});
}
