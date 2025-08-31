import create from "zustand";
interface AuthState {
  user: any | null;
  tokens: { accessToken: string; idToken: string; refreshToken: string } | null;
  setUser: (user: any) => void;
  setTokens: (tokens: any) => void;
  logout: () => void;
}
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  tokens: null,
  setUser: (user) => set({ user }),
  setTokens: (tokens) => set({ tokens }),
  logout: () => set({ user: null, tokens: null }),
}));