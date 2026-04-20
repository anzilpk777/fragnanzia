const SESSION_DURATION_MS = 30 * 60 * 1000;

export const clearAuthSession = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("userId");
  localStorage.removeItem("authExpiresAt");
};

export const setAuthSession = ({ token, user }) => {
  const userId = user?._id || user?.id;

  if (!token || !userId) {
    return;
  }

  localStorage.setItem("authToken", token);
  localStorage.setItem("userId", userId);
  localStorage.setItem("authExpiresAt", String(Date.now() + SESSION_DURATION_MS));
};

export const isAuthSessionValid = () => {
  const token = localStorage.getItem("authToken");
  const userId = localStorage.getItem("userId");
  const expiresAt = Number(localStorage.getItem("authExpiresAt"));

  if (!token || !userId || !expiresAt || Date.now() >= expiresAt) {
    clearAuthSession();
    return false;
  }

  return true;
};

export const getAuthUserId = () => {
  if (!isAuthSessionValid()) {
    return null;
  }

  return localStorage.getItem("userId");
};
