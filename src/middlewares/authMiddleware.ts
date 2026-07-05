/**
 * @file auth.middleware.ts
 * @description Authentication middleware for validating JSON Web Tokens (JWT).
 * Secures routes by verifying the authorization header, decoding user payloads,
 * and attaching the user metadata to the custom request object.
 * * @requires jsonwebtoken
 * @requires dotenv
 * * @example
 * // Apply to an Express router path to protect the route:
 * router.get("/protected-route", verifyToken, coreController);
 */

import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request{
    user?:{
        id: number,
        role: string
    }
}

export const verifyToken=(

req:AuthRequest,
res:Response,
next:NextFunction

)=>{

const authHeader=req.headers.authorization;

if(!authHeader){

return res.status(401).json({
message:"No token"
});

}

const token=authHeader.split(" ")[1];

try{

const decoded= jwt.verify(
token,
process.env.JWT_SECRET as string
);

req.user=decoded as {
    id: number,
    role: string
};

next();

}

catch{

return res.status(401).json({
message:"Invalid token"
});

}

}