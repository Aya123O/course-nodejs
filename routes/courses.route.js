import express from 'express';
import {body,validationResult} from 'express-validator'
import {getcourses,getcourse,addcourse,updatecourse,deletecourse} from '../controllers/courses.controller.js';
import { verifytoken } from '../middleware/verifyToken.js';
import { allowedTo } from '../middleware/allowedTo.js';
const router =express.Router();
router.route('/')
.get(getcourses)
.post(body('name').notEmpty().withMessage('Name is Required'),body('price').notEmpty().withMessage('Price is Required'),verifytoken,allowedTo('admin'),addcourse);

//Get course by id
router. route('/:id')
.get(getcourse)
.patch(body('name').notEmpty().withMessage('Name is Required'),body('price').notEmpty().withMessage('Price is Required'),verifytoken,allowedTo('admin'),updatecourse)
.delete(verifytoken,allowedTo('admin'),deletecourse);
export default router;