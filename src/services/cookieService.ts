import Cookies from "js-cookie";

export const cookiesHelper = {
  getUser() {
    const value = Cookies.get("user-info");
    if (!value) return null;

    try {
      const decoded = atob(value);

      const parts = decoded.split("|");
      if (parts.length !== 4) {
        throw "Invalid user";
      }

      const [id, name, rolesStr, expTimeStr] = parts;
      const parsed = {
        id,
        name,
        userRoles: rolesStr,
        expiry: expTimeStr,
      };

      return parsed;
    } catch (error) {
      // TODO: Don't throw handle error gracefully
      throw error;
      return null;
    }
  },
};
