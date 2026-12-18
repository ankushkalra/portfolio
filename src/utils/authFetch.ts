import { useUserStore } from "../store/userStore";

export const authFetch: typeof fetch = async (input, init) => {
  const response =
    init !== undefined ? await fetch(input, init) : await fetch(input);

  if (response.status === 401) {
    useUserStore.getState().setSessionExpired(true);
  }

  return response;
};
