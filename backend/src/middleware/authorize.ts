import { NextFunction, Request, Response } from "express";
import { JWTPayload } from "../utils/generateToken.js";

// authorize middleware to check if the user has the required role to access the route
export const authorize = (...roles: JWTPayload["role"][]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const role = req.headers["x-auth-role"] as JWTPayload["role"] | undefined;

    // does uer have role xa ki nai
    if (!role) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    // is the user's role allowed
    if(!roles.includes(role)){
      return res.status(403).json({
        message: "You dont have permisson to access this"
      })
    }
    next();
  };
};
