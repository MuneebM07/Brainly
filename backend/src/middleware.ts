
import type { Request, Response, NextFunction } from 'express';
import jwt,  { type JwtPayload } from "jsonwebtoken";
import { JWT_PASSWORD } from './config.js';
 

export const userMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers["authorization"];
    
    if (!header) {
        res.status(403).json({
            message: "Authorization header missing"
        })
        return;
    }

    try {
        const decoded = jwt.verify(header, JWT_PASSWORD);
        
        if (typeof decoded === "string") {
            res.status(403).json({
                message: "Invalid token"
            })
            return;    
        }
        // @ts-ignore
        req.userId = (decoded as JwtPayload).id;
        next()
    } catch (error) {
        res.status(403).json({
            message: "Invalid or expired token"
        })
    }
}