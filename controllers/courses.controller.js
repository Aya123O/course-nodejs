// import {courses} from '../data/courses.js';
import { validationResult } from "express-validator";
import { Course } from '../models/course.model.js';
import { SUCCESS, ERROR, FAIL } from '../utils/httpStatusText.js';
import e from "express";
import asyncWrapper from "../middleware/asyncWrapper.js";
import AppError from "../utils/AppError.js";
import { allowedTo } from "../middleware/allowedTo.js";
/**********************************return course by id************************************ */
export const getcourse = asyncWrapper (
    async(req,res,next)=>{

        const course = await Course.findById(req.params.id);

         if(course){
            res.json({status:SUCCESS,data:{course}});
        }else{

            const error = AppError.create(`No course found with id ${req.params.id}`,404,FAIL);
            return next(error);

        }
}
)
/**********************************return all courses************************************ */
export const getcourses = async (req,res)=>{
    let {limit,page} = req.query;
    let skip = (page - 1) * limit;

    let courses= await Course.find().limit(limit).skip(skip);
    res.json({status: SUCCESS,data:{courses}})
}
/**********************************add, update, delete course************************************ */
export const addcourse = async(req,res,next)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
       const error = AppError.create(errors.array(),400,FAIL);
       return next(error);
    }
    const newCourse = new Course(req.body);
    await newCourse.save();
    res.json({status:SUCCESS,data:{course:newCourse}});

}
export const updatecourse = asyncWrapper( async (req,res)=>{
            const id =req.params.id
            let course = await Course.findByIdAndUpdate(id,{$set:{...req.body}});
            res.json({status:SUCCESS,data:{course}});


}
);
export const deletecourse =async (req,res)=>{
    const id =req.params.id ;
    await Course.findByIdAndDelete(id);
    res.json({status:SUCCESS,data:null})
}
