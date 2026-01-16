import React, { createContext, useContext, useMemo, useState } from "react";
import { jwtDecode } from "jwt-decode";

type JwtPayload = {
  exp?: number;
  email?: string;
  role?: string;
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string;
};

type AuthState = {
  token: string | null;
  role: string | null;
  isAuthenticated: boolean;
  loginWithToken: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

function getRoleFromToken(token: string): string | null {
  try {
    const payload = jwtDecode<JwtPayload>(token);
    return (
      payload.role ??
      payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ??
      null
    );
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [role, setRole] = useState<string | null>(() => (token ? getRoleFromToken(token) : null));

  const loginWithToken = (newToken: string) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setRole(getRoleFromToken(newToken));
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setRole(null);
  };

  const value = useMemo<AuthState>(
    () => ({
      token,
      role,
      isAuthenticated: !!token,
      loginWithToken,
      logout,
    }),
    [token, role]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
