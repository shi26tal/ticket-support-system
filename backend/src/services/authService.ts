import bcrypt from "bcrypt";
import { loginSchema, registerSchema } from "../validations/authValidation.js";
import { z } from "zod";
import { generateToken } from "../utils/generateToken.js";
import { userRepository } from "../repository/userRepository.js";
import { Role } from "../../generated/prisma/enums.js";
import { tokenRepository } from "../repository/tokenRepository.js";
import { randomUUID } from "crypto";
import {
  generateRefreshToken,
  hashRefreshToken,
} from "../utils/generateRefreshToken.js";
import { refreshTokenRepository } from "../repository/refreshTokenRepository.js";
import { prisma } from "../config/db.js";

// type definition
// extract the inferred type
type RegisterData = z.infer<typeof registerSchema>;
type LoginData = z.infer<typeof loginSchema>;

// register - logic
export const createAccount = async (data: RegisterData, role: Role) => {
  // check if email already exist

  const existingUser = await userRepository.findByUsername(data.username);

  if (existingUser) {
    throw new Error("user with this username already exists");
  }

  const existingEmail = await userRepository.findByEmail(data.email);

  if (existingEmail) {
    throw new Error("user with this email already exists");
  }

  // hash password
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // create user
  const user = await userRepository.createUser({
    ...data,
    password: hashedPassword,
    role,
  });

  // yeta bata user aayo

  // dont return password
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
};

// one createAccount function can be used to create both customer and agent accounts, so we can create two separate functions for that

export const createUser = (data: RegisterData) =>
  createAccount(data, "CUSTOMER");
export const createAgent = (data: RegisterData) => createAccount(data, "AGENT");

// login
export const loginUser = async ({ username, password }: LoginData) => {
  // find user by username
  const user = await userRepository.findByUsername(username);

  if (!user) {
    throw new Error("invalid username or password");
  }

  if (!user.isActive) {
    throw new Error("Account is deactivated");
  }

  // compare  entered password with hashed password
  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    throw new Error("invalid username or password");
  }

  const accessToken = await generateToken({
    userId: user.id,
    username: user.username,
    role: user.role,
  });

  const { token: refreshToken, tokenHash } = generateRefreshToken();

  const familyId = randomUUID();

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  await refreshTokenRepository.create({
    tokenHash,
    familyId,
    userId: user.id,
    expiresAt,
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  };
};

// logout
// jwt exp uses Unix time in seconds, where JS Date expects milliseconds
export const logoutUser = async (
  jti: string,
  exp: number,
  refreshToken: string,
  userId: number,
) => {
  const tokenHash = hashRefreshToken(refreshToken);

  // Find the refresh token in the database.
  const storedToken = await refreshTokenRepository.findByTokenHash(tokenHash);

  if (!storedToken) {
    throw new Error("Invalid refresh token");
  }

  // Verify that the refresh token belongs to the authenticated user.
  if (storedToken.userId !== userId) {
    throw new Error("Refresh token does not belong to this user");
  }

  if (storedToken.revokedAt) {
    throw new Error("Refresh token already revoked");
  }

  if (storedToken.expiresAt <= new Date()) {
    throw new Error("Refresh token expired");
  }

  const expiresAt = new Date(exp * 1000);

  await tokenRepository.revokeSession(jti, expiresAt, tokenHash);

  return {
    message: "Logged out successfully",
  };
};

export const refreshUserSession = async (token: string) => {
  // hash the incomming token
  const tokenHash = hashRefreshToken(token);

  // find the token
  const storedToken = await refreshTokenRepository.findByTokenHash(tokenHash);

  if (!storedToken) {
    throw new Error("Invalid refresh token");
  }

  if (storedToken.revokedAt) {
    await refreshTokenRepository.revokeByFamilyId(storedToken.familyId);
    throw new Error("Refresh token reuse detected. Please log in again.");
  }

  if (storedToken.expiresAt <= new Date()) {
    throw new Error("Refresh token expired. Please log in again.");
  }

  if (!storedToken.user.isActive) {
    throw new Error("Account is deactivated");
  }

  // Generate a new access token
  const accessToken = generateToken({
    userId: storedToken.user.id,
    username: storedToken.user.username,
    role: storedToken.user.role,
  });

  // Generate a new refresh token
  const { token: newRefreshToken, tokenHash: newTokenHash } =
    generateRefreshToken();

  // Set new refresh token expiry to 7 days
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  try {
    await refreshTokenRepository.rotate(tokenHash, {
      tokenHash: newTokenHash,
      familyId: storedToken.familyId,
      userId: storedToken.userId,
      expiresAt,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Refresh token already used"
    ) {
      await refreshTokenRepository.revokeByFamilyId(storedToken.familyId);
      throw new Error("Refresh token reuse detected. Please log in again.");
    }

    throw error;
  }

  return {
    accessToken,
    refreshToken: newRefreshToken,
    user: {
      id: storedToken.user.id,
      name: storedToken.user.name,
      username: storedToken.user.username,
      email: storedToken.user.email,
      role: storedToken.user.role,
    },
  };
};
