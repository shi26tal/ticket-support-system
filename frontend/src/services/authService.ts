import api from "./api";

export type RegisterData = {
  name: string;
  email: string;
  username: string;
  password: string;
};

export type LoginData = {
  username: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  user: {
    id: number;
    name: string;
    username: string;
    email: string;
    role: "CUSTOMER" | "AGENT" | "ADMIN";
  };
};

export type RefreshResponse = {
  message: string;
  accessToken: string;
  user: {
    id: number;
    name: string;
    username: string;
    email: string;
    role: "CUSTOMER" | "AGENT" | "ADMIN";
  };
};

export const registerUser = async (data: RegisterData) => {
  const response = await api.post("/auth/register", data);

  return response.data;
};

export const loginUser = async (data: LoginData) => {
  const response = await api.post<LoginResponse>("/auth/login", data);

  return response.data;
};

// React state resets.browser still has the HttpOnly refresh cookie.refreshSession() sends a request to /auth/refresh
// Backend validates the cookie and rotates the refresh token.
// Frontend receives a new access token and user information.

export const refreshSession = async () => {
  const response = await api.post<RefreshResponse>("/auth/refresh");

  return response.data;
};