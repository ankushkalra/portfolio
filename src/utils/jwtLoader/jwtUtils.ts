export const isTokenActive = (expirationTime: number | undefined): boolean => {
  try {
    if (!expirationTime) {
      return false;
    }
    const currentTime = Math.floor(Date.now() / 1000);
    const remainingTime = expirationTime - currentTime;

    return remainingTime > 120; // Remaining time > 2 minutes
  } catch (error) {
    // TODO: log error
    console.log(error);
    return false;
  }
};
