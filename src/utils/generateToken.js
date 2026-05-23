import jwt from 'jsonwebtoken'

export const generate_token=(userId,res)=>{
    const payload={id:userId};
    const token=jwt.sign(payload,process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPIRES_IN || "7d" // "||" ke baad vala is default
    });
    res.cookie("jwt",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV==="production",
        sameSite:"Strict",
        maxAge:1000*60*60*24*7 //is in milli seconds so we convert it to 7days
    });
    return token;

};