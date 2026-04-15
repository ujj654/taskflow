
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types";

interface AuthState {
  user: User | null;
  token: string | null;
  darkMode: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  toggleDark: () => void;
  initializeTheme: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      darkMode: false,

      setAuth: (user, token) => {
        localStorage.setItem("tf_token", token);
        localStorage.setItem("tf_user", JSON.stringify(user));
        set({ user, token });
      },

      logout: () => {
        localStorage.removeItem("tf_token");
        localStorage.removeItem("tf_user");
        set({ user: null, token: null });
      },

      toggleDark: () => {
        const newDark = !get().darkMode;

        // Apply/remove class on <html>
        document.documentElement.classList.toggle("dark", newDark);

        set({ darkMode: newDark });
      },

      // Run this once on app start
      initializeTheme: () => {
        const saved = get().darkMode;

        if (saved) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      },
    }),
    {
      name: "tf_auth",
    }
  )
);

