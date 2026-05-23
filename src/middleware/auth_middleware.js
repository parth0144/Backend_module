import jwt from "jsonwebtoken";
import {prisma} from "../config/db.js";

export const authmiddleware=async (req,res,next)=>{
    console.log("AuthMiddleware Reached");
    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        token=req.headers.authorization.split(" ")[1]; //split karta hai header into Bearer and token value

    }
    else if(req.cookies?.jwt){
        token=req.cookies.jwt;
    }

    if(!token){
        return res.status(401).json({error:"Not authorized/ No token provided"});
    }

    try{
        //verify token and extract user id
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        const user=await prisma.user.findUnique({
            where:{id:decoded.id}
        });
        if(!user){
            return res.status(401).json({error:"No user exists"});
        }
        req.user=user;
        return next();
    }
    catch(err){
        return res.status(401).json({error:"Not authorized, token failed"});

    }
};
