import {Response} from 'express'
import prisma from '../lib/prisma'
import { AuthRequest } from '../middlewares/authMiddleware'
import { generateTrackingId } from '../utils/generateTrackingId'

export const createOrder = async(
    req: AuthRequest,
    res: Response
)=>{
    try{
        const {customerName, customerPhone, pickupAddress, deliveryAddress, packageWeight, packageDescription, codAmount} = req.body;
        const trackingId = generateTrackingId();
        const seller = await prisma.seller.findUnique({
            where:{
                userId:req.user?.id
            }
        });

        if(!seller){
            return res.status(404).json({
                message:"Seller Not Found!"
            })
        }

        const order = await prisma.order.create({
            data:{
                trackingId,

                customerName,
                customerPhone,

                pickupAddress,
                deliveryAddress,

                packageWeight,
                packageDescription,
                codAmount,

                sellerId: seller.id
            }
        });

        await prisma.trackingHistory.create({
            data:{
                orderId: order.id,
                status:"PENDING_PICKUP",
                updatedBy:req.user!.id
            }
        });

        return res.status(201).json({
            message:"Order Created.",
            order
        });


    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Server Error"
        });
    }
}

export const getOrders = async (
    req: AuthRequest,
    res: Response
)=>{
    try{
        const seller = await prisma.seller.findUnique({
            where:{userId : req.user?.id}
        });

        const orders = await prisma.order.findMany({
            where:{sellerId: seller?.id},
            orderBy:{createdAt:'desc'}
        });
        return res.json(orders);

    }catch(err){
        return res.status(500).json({
            message:"Server Error!"
        })
    }
}