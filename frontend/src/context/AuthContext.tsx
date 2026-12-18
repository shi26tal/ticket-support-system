import {
  createContext,
  useState,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import { refreshSession } from "../services/authService";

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
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (user: User, accessToken: string) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const hasRestoredSession = useRef(false);

  const isAuthenticated = user !== null;

  const login = (user: User, accessToken: string) => {
    setUser(user);
    setAccessToken(accessToken);
  };

  useEffect(() => {
  if (hasRestoredSession.current) return;

  hasRestoredSession.current = true;

  const restoreSession = async () => {
    try {
      const response = await refreshSession();

      setUser(response.user);
      setAccessToken(response.accessToken);
    } catch (error) {
      console.log("No active session found.",error);
      setUser(null);
      setAccessToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  restoreSession();
}, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated,
        isLoading,
        login,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
