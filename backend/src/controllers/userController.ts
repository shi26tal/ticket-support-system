import { Request, Response } from "express";
import { getProfileService, getUsersService } from "../services/userService.js";

export const getUsersController = async (req: Request, res: Response) => {
  try {
    const users = await getUsersService();

    return res.status(200).json({
      message: "users fetched successfully",
      users,
    });
  } catch (error) {
    return res.status(500).json({
      message: "something went wrong",
    });
  }
};

export const getMyProfileController = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.headers["x-auth-user-id"]);

    const user = await getProfileService(userId);

    return res.status(200).json({
      message: "Profile fetched successfully",
      user,
    });
  } catch (error) {
    return res.status(404).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};
