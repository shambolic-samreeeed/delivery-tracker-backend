import { Response, NextFunction } from "express";
import { AuthRequest } from "./authMiddleware";

export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    
    // 1. Check if the user is even logged in
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 2. Check if the user's role is allowed
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }

    // 3. Everything is fine, move to the next function (the controller)
    next();
  };
};