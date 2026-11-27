
import  { createContext, useContext, useEffect, useState, } from "react";

const AuthContext = createContext(null);

const URL = "https://lunavest-ecormerce.onrender.com";
const token = localStorage.getItem("token");

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Restore authentication on application load
  useEffect(() => {
  const checkAuth = async () => {
    const token = localStorage.getItem("token");

    // No token means the user is not logged in
    if (!token) {
      setUser(null);
      setAuthLoading(false);
      return;
    }

    try {
      const response = await fetch(`${URL}/auth/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        localStorage.removeItem("token");
        setUser(null);
        return;
      }

      const data = await response.json();
      setUser(data.user);
    } catch (error) {
      console.error("Authentication check failed:", error);
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  checkAuth();
}, []);

  // Store authenticated user
  const login = (userData, token) => {
    localStorage.setItem("token",token)
    setUser(userData);
  };

  // Logout user
  const logout = async () => {
    // const token = localStorage.getItem("token")
    const response = await fetch(`${URL}/auth/logout`, {
      method: "POST",
      headers: {
      Authorization: `Bearer ${token}`,
    },
    });

    if (!response.ok) {
      throw new Error("Unable to logout");
    }
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        authLoading,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default function Auth () {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
