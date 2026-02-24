"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { User } from "../features/auth/types/auth";

type AuthContextType = {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isAuthReady: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getStoredToken() {
  if (typeof window === "undefined") {
    return null;
  }

  try { return localStorage.getItem("userToken"); }
  catch { return null; }
}

function getStoredUser() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const data = localStorage.getItem("userInfo");
    const stored = data ? JSON.parse(data) : null;
    if (!stored || !['string', 'number'].includes(typeof stored.id)) return null;
    if (stored.firstName !== undefined && typeof stored.firstName !== 'string') return null;
    if (stored.email !== undefined && typeof stored.email !== 'string') return null;
    return stored as User;
  } catch {
    return null;
  }
}


export function AuthContextProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    setToken(getStoredToken());
    setUser(getStoredUser());
    setIsAuthReady(true);
  }, []);

  const isAuthenticated = !!token && !!user;

  // login
  function login(token: string, userData: User) {
    if (typeof window !== "undefined") {
      localStorage.setItem("userToken", token);
      localStorage.setItem("userInfo", JSON.stringify(userData));
    }

    setToken(token);
    setUser(userData);
  }

  // logout
  function logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("userToken");
      localStorage.removeItem("userInfo");
    }

    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated,
      isAuthReady,
      login,
      logout,
    }),
    [token, user, isAuthenticated, isAuthReady],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {

  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthContextProvider");
  }
  return context;
}
