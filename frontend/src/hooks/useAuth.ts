import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/lib/api";
import { useToastStore } from "@/store/toast";

export function useAuth() {
  const { user, token, setAuth, logout } = useAuthStore();
  const addToast = useToastStore(s => s.add);

  const login = async (email: string, password: string) => {
    const data = await authApi.login({ email, password });
    setAuth(data.user, data.token);
    addToast("Welcome back!", "success");
  };

  const register = async (name: string, email: string, password: string) => {
    const data = await authApi.register({ name, email, password });
    setAuth(data.user, data.token);
    addToast("Account created!", "success");
  };

  return { user, token, isAuthenticated: !!token, login, register, logout };
}