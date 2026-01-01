import mongoose from "mongoose";
import validator from "validator";
const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true, validate: [validator.isEmail , 'Invalid email address'] },
    password: { type: String, required: true },
    token:String ,
    role:{
        type :String,
        enum:["admin", "user", "moderator"],
        default:"user"
    },
    avatar:{
        type:String ,
        default:'../uploads/images.jpg'
    }
});
export const User = mongoose.model('User', userSchema);