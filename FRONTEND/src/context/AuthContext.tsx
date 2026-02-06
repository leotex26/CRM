import { createContext, useState, useEffect, useContext, ReactNode } from "react";
import { jwtDecode } from "jwt-decode";

type User = {
  prenom: string;
  nom: string;
  role: string;
  avatar: string;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  const [user, setUser] = useState<User | null>(null);

  // Decode token quand il change
  useEffect(() => {
    if (token) {
      try {
        const payload: any = jwtDecode(token);

        const getAvatar = (role: string) => {
          if (role === "ADMIN") {
            return "https://us.123rf.com/450wm/asmati/asmati2005/asmati200500405/147126493-user-avatar-illustration-anonymous-sign-white-icon-with-gray-dropped-limitless-shadow-on-green-to.jpg";
          } 
          // autre rôle
          return "https://www.shutterstock.com/image-vector/default-avatar-icon-vector-social-600nw-2180009415.jpg";
        };

        setUser({
          prenom: payload.prenom,
          nom: payload.nom,
          role: payload.role,
          avatar : getAvatar(payload.role)
        });
      } catch (error) {
        console.error("Token invalide");
        logout();
      }
    }
  }, [token]);

  const login = (token: string) => {
    localStorage.setItem("token", token);
    setToken(token);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth doit être utilisé dans AuthProvider");
  }

  return context;
};
