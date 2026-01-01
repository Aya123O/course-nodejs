import jwt from "jsonwebtoken";

export const verifytoken = (req,res,next)=>{
    const authHeader = req.headers['Authorization'] || req.headers['authorization'];
    if(!authHeader){
        return res.status(400).json({message : "token is Required"})
    }
    const token = authHeader.split(' ')[1];
    try{
            const decodedToken = jwt.verify(token ,process.env.JWT_SECRET)
            req.decodedToken = decodedToken ;
            console.log(decodedToken)
            next();

    }catch(err){
                return res.status(400).json({message : "token is invaild"})


    }


}