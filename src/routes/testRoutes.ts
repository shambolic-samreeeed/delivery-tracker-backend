import express from "express";
import { verifyToken } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";



const router=express.Router();

router.get(

"/admin",

verifyToken,

authorize("ADMIN"),

(req,res)=>{

res.json({
message:"Admin route"
});

}

);

router.get(

"/seller",

verifyToken,

authorize("SELLER"),

(req,res)=>{

res.json({
message:"Seller route"
});

}

);

router.get(

"/rider",

verifyToken,

authorize("RIDER"),

(req,res)=>{

res.json({
message:"Rider route"
});

}

);

export default router;