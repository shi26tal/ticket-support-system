import { createContext, useState, type ReactNode } from "react";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  role: "CUSTOMER" | "AGENT" | "ADMIN";
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;

  login: (
    user: User,
    accessToken: string,
    refreshToken: string,
    rememberMe: boolean,
  ) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const [accessToken, setAccessToken] = useState<string | null>(null);

  const [refreshToken, setRefreshToken] = useState<string | null>(null);

  const isAuthenticated = user !== null;

  const login = (
    user: User,
    accessToken: string,
    refreshToken: string,
    rememberMe: boolean,
  ) => {
    setUser(user);
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);

    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem("accessToken", accessToken);
    storage.setItem("refreshToken", refreshToken);
    storage.setItem("user", JSON.stringify(user));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        refreshToken,
        isAuthenticated,
        login
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
