import { users } from "../data/users.js";

const SESSION_KEY = "relatos-de-papel.user";
const SIMULATED_DELAY_MS = 220;

function isValidStoredUser(value) {
  return (
    Boolean(value) &&
    typeof value === "object" &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.email === "string"
  );
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export const authService = {
  async login(email, password) {
    const normalizedEmail = String(email ?? "")
      .trim()
      .toLowerCase();
    const rawPassword = String(password ?? "");

    await wait(SIMULATED_DELAY_MS);

    if (!normalizedEmail || !rawPassword) {
      throw new Error("Introduce tu correo electrónico y contraseña.");
    }

    const user = users.find(
      (candidate) =>
        candidate.email.toLowerCase() === normalizedEmail &&
        candidate.password === rawPassword,
    );

    if (!user) {
      throw new Error(
        "Correo electrónico o contraseña incorrectos. Inténtalo de nuevo.",
      );
    }

    const publicUser = sanitizeUser(user);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    } catch {
      // Si localStorage no está disponible, se mantiene la sesión solo en memoria.
    }
    return publicUser;
  },

  getCurrentUser() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!isValidStoredUser(parsed)) {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      return sanitizeUser(parsed);
    } catch {
      try {
        localStorage.removeItem(SESSION_KEY);
      } catch {
        // Ignorar si el almacenamiento no es accesible.
      }
      return null;
    }
  },

  logout() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignorar si el almacenamiento no es accesible.
    }
  },
};
