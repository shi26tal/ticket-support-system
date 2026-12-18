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
  refreshToken: string;
  user: {
    id: string;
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
