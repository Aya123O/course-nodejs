import { User } from "../models/user.model.js";
import { SUCCESS,FAIL } from '../utils/httpStatusText.js';
import AppError from "../utils/AppError.js";
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { upload } from "../middleware/multer.js";

/**********************************return all users************************************ */
export const getusers = async (req,res)=>{
    let {limit,page} = req.query;
    let skip = (page - 1) * limit;
    let users= await User.find({},{password:0,__v:0}).limit(limit).skip(skip);
    res.json({status: SUCCESS,data:{users}})
}
export const register = async (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        const error = AppError.create(errors.array(),400,FAIL);
        return next(error);
    }
    const {firstName,lastName,email,password,role} = req.body;
    let oldUser = await User.findOne({email});
    if(oldUser){
        res.status(400).json({status:FAIL,message:"User already exists, please login"});
        return;

    }
    let hashedPassword = await bcrypt.hash(password,10);
    let newUser =new User ({firstName,lastName,email,password:hashedPassword,role, avatar: req.file ? req.file.path : "uploads/default.jpg"});
    const token = jwt.sign(  { email: newUser.email, id: newUser._id,role: newUser.role }, process.env.JWT_SECRET)
    newUser.token= token
    console.log(req.file)

    await newUser.save();
    res.json({status:SUCCESS,data:{user:newUser}});
} ;
export const login = async (req,res)=>{
    let {email,password} = req.body;
    let user =await User.findOne({email});
if (!user) {
        return res.status(400).json({ status: 'fail', message: 'Invalid email or password' });
    }

    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
        return res.status(400).json({ status: 'fail', message: 'Invalid email or password' });
    }
    const token = jwt.sign({ email: user.email, id: user._id,role:user.role }, process.env.JWT_SECRET)
    user.token= token

    res.json({ status: 'success', message: 'Login successful', data: { user: { email: user.email, firstName: user.firstName, lastName: user.lastName,token:user.token,role:user.role } } });
} ;