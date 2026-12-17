
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWTPayload } from "../utils/generateToken.js";
import { tokenRepository } from "../repository/tokenRepository.js";

export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  const token = authorization.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token not found",
    });
  }

  const secretKey = process.env.JWT_SECRET;

  if (!secretKey) {
    return res.status(500).json({
      message: "Server configuration error",
    });
  }

  let payload: JWTPayload;

  try {
    payload = jwt.verify(token, secretKey) as JWTPayload;
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }

  if (!payload.jti || typeof payload.exp !== "number") {
    return res.status(401).json({
      message: "Invalid token payload",
    });
  }

  const revokedToken = await tokenRepository.isTokenRevoked(payload.jti);

  if (revokedToken) {
    return res.status(401).json({
      message: "Token has been revoked. Please log in again.",
    });
  }

  req.headers["x-auth-user"] = payload.username;
  req.headers["x-auth-user-id"] = String(payload.userId);
  req.headers["x-auth-role"] = payload.role;
  req.headers["x-auth-jti"] = payload.jti;
  req.headers["x-auth-exp"] = String(payload.exp);

  next();
};
