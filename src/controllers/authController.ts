import {Request, Response} from "express";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import prisma from "../lib/prisma";
import { AuthRequest } from "../middlewares/authMiddleware";

export const register = async(
    req: Request,
    res: Response,
)=>{
    try{
        const{name, email, password, role} = req.body;
        const existingUser = await prisma.user.findUnique({
            where:{
                email
            }
        });

        if(existingUser){
            return res.status(400).json({
                message:"The User Already Exists."
            });
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const user = await prisma.user.create({
            data:{
                name, email, password: hashedPassword, role
            }
        });

        return res.status(201).json({
            message: "User Registered Successfully.", user
        });
    }

    catch(error){
        console.log(error);

        return res.status(500).json({
            message:"Server Error"
        })
    }
}

export const login = async(
    req:Request,
    res: Response,
)=>{
    try{
        const {email, password} = req.body;

    const user = await prisma.user.findUnique({
        where:{email}
    })

    if(!user){
        return res.status(404).json({message:"The user doesnt exist."})
    }

    const match = await bcrypt.compare(password, user.password)

    if(!match){
        return res.status(401).json({message:"Invalid Credentials!"})
    }

    const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET as string, {expiresIn:'7d'})

    return res.json({
        message:"Logged in Successfully",
        token,
        userName: user.name,
        role: user.role
    })

    }catch(err){
        console.log(err)
        return res.status(500).json({message:"Server Error!"})
    }
}

export const getMe = async(
    req: AuthRequest,
    res: Response
)=>{
    try{
        if (!req.user?.id) {
            return res.status(401).json({message: "Unauthorized"});
        }

        const user = await prisma.user.findUnique({
            where: {id: req.user.id}, // req.user has id field in its token, using that to return the below values.
            select: {id: true, name: true, email: true, role: true}
        });

        return res.json(user);
    }catch(err){
        return res.status(500).json({message: "Server Errror!"});
    }
}