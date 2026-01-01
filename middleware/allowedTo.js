import AppError from '../utils/AppError.js';

export const allowedTo = (...roles) =>{
    console.log(roles)
    return (req,res,next) =>{
        if(!roles.includes(req.decodedToken.role)){

                return next(AppError.create('it is not allowed to do this action',401));

        }
        next()

    }

}