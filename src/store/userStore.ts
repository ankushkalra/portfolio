import { create } from "zustand";
import { cookiesHelper } from "../services/cookieService";
import { isTokenActive } from "../utils/jwtLoader/jwtUtils";

export type User = {
  id: string;
};

interface UserState {
  user: User | null;
  sessionExpired: boolean;
  setSessionExpired: (state: boolean) => void;
}

export const useUserStore = create<UserState>()((set /*, get */) => {
  const store = {
    user: (() => {
      const storedUser = cookiesHelper.getUser?.();
      return storedUser && isTokenActive(Number(storedUser.expiry))
        ? storedUser
        : null;
    })(),
    sessionExpired: false,
    setSessionExpired: (state: boolean) => set({ sessionExpired: state }),
  };

  return store;
});
