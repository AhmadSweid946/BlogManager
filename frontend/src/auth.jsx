/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { clearPassword, getPassword, savePassword } from "./api.js";

const AuthContext = createContext(null);

// Keeps track of whether the admin is logged in, for every page.
export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => Boolean(getPassword()));

  const login = (password) => {
    savePassword(password);
    setIsAdmin(true);
  };

  const logout = () => {
    clearPassword();
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

// Wrap a page with this to send visitors who are not logged in to /login.
export function RequireAdmin({ children }) {
  const { isAdmin } = useAuth();
  const location = useLocation();
  if (!isAdmin) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}
