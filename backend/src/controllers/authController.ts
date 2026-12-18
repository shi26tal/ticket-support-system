import { Request, Response } from "express";
import {
  createUser,
  loginUser,
  logoutUser,
  refreshUserSession,
} from "../services/authService.js";

export const registerUser = async (req: Request, res: Response) => {
  try {
    // userService bata import gareko and just await and call it and pass the req.body
    // so that userService can get access to req.body (name,email,password)
    const user = await createUser(req.body);

    return res.status(201).json({
      message: "user register successfully",
      user,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message === "user with this email already exists" ||
        error.message === "user with this username already exists"
      ) {
        return res.status(409).json({
          message: error.message,
        });
      }
    }

    res.status(500).json({
      message: "something went wrong",
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await loginUser(req.body);

    const { refreshToken, ...responseData } = result;

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/auth",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json(responseData);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "invalid username or password") {
        return res.status(401).json({
          message: error.message,
        });
      }
    }

    return res.status(500).json({
      message: "something went wrong",
    });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const jti = req.headers["x-auth-jti"] as string;
    const exp = Number(req.headers["x-auth-exp"]);
    const userId = Number(req.headers["x-auth-user-id"]);
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(400).json({
        message: "Refresh token is required",
      });
    }

    await logoutUser(jti, exp, refreshToken, userId);

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/auth",
    });

    return res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message === "Invalid refresh token" ||
        error.message === "Refresh token does not belong to this user" ||
        error.message === "Refresh token already revoked" ||
        error.message === "Refresh token expired"
      ) {
        return res.status(401).json({
          message: error.message,
        });
      }
    }
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(400).json({
        message: "Refresh token is required",
      });
    }

    const result = await refreshUserSession(refreshToken);

    const { refreshToken: newRefreshToken, ...responseData } = result;

    // Store the rotated refresh token in the cookie
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/auth",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Token refreshed successfully",
      ...responseData,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message === "Invalid refresh token" ||
        error.message === "Refresh token expired. Please log in again." ||
        error.message === "Refresh token reuse detected. Please log in again."
      ) {
        return res.status(401).json({ message: error.message });
      }

      if (error.message === "Account is deactivated") {
        return res.status(403).json({ message: error.message });
      }
    }

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
