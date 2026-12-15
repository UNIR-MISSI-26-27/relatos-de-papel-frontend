import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./AuthContext.js";
import { authService } from "../services/authService.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const login = useCallback(async (email, password) => {
    const authenticatedUser = await authService.login(email, password);
    setUser(authenticatedUser);
    return authenticatedUser;
  }, []);
  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);
  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, logout }),
    [user, login, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
