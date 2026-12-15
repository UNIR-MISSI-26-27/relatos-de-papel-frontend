import { users } from "../data/users.js";

const SESSION_KEY = "relatos-de-papel.user";

export const authService = {
  async login(email, password) {
    const user = users.find(
      (candidate) =>
        candidate.email.toLowerCase() === email.trim().toLowerCase() &&
        candidate.password === password,
    );
    if (!user) throw new Error("Correo o contraseña incorrectos.");
    const publicUser = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    return publicUser;
  },
  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  },
  logout() {
    localStorage.removeItem(SESSION_KEY);
  },
};
