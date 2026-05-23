import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generate_token } from "../utils/generateToken.js";

const register=async (req,res)=>{
    const {name,email,password}=req.body;

    //check if user already exists
    const user_exists=await prisma.user.findUnique({
        where :{email:email}
    });
    
    if(user_exists){
        return res.
        status(400).//it is 4XX error code means error at client side if user already exists 400 will show(custom,here)
        json({error:"User already exists with this email"});
    }
    //hash password to make them secure
    const salt=await bcrypt.genSalt(10);
    const hashedpass=await bcrypt.hash(password,salt);

    const user =await prisma.user.create({
        data:{
            name,
            email,
            password:hashedpass
        }
    }); 

    const token=generate_token(user.id,res);


    res.status(201).json({
        status:"success",
        data:{
            id:user.id,
            name:name,
            email:email
        },
        token
    });
};

const login=async (req,res) =>{
    const {email,password}=req.body;

    const user=await prisma.user.findUnique({
        where :{email:email}
    });
    
    if(!user){
        return res.
        status(401).//it is 4XX error code means error at client side if user already exists 400 will show(custom,here)
        json({error:"Invalid user or password"});
    }
    
    const ispassvalid=await bcrypt.compare(password,user.password);

    if(!ispassvalid){
        return res.
        status(401).//it is 4XX error code means error at client side if user already exists 400 will show(custom,here)
        json({error:"Invalid user or password"});
    }

    const token=generate_token(user.id,res);


    res.status(200).json({
        status:"success",
        data:{
            id:user.id,
            email:user.email
        },
        token
    });

};

const logout=async (req,res)=>{
    res.cookie("jwt","",{
        httpOnly:true,
        expires:new Date(0) //right now
    });

    res.status(200).json({
        status:"success",
        message:"Logged Out Successfully"
    });
};



export {register,login,logout};
