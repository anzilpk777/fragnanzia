export const clearAuthSession = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("userId");
  localStorage.removeItem("name");
  localStorage.removeItem("role");
  localStorage.removeItem("profileImage");
};

export const setAuthSession = ({ token, user }) => {
  const userId = user?._id || user?.id;

  if (!token || !userId) {
    return;
  }

  localStorage.setItem("authToken", token);
  localStorage.setItem("accessToken", token);
  localStorage.setItem("userId", userId);
  localStorage.setItem("name", user?.name || "");
  localStorage.setItem("role", user?.role || "");
  localStorage.setItem("profileImage", user?.profileImage || user?.image || "");
};

export const isAuthSessionValid = () => {
  const token = localStorage.getItem("authToken");
  const userId = localStorage.getItem("userId");

  return Boolean(token && userId);
};

export const getAuthUserId = () => {
  if (!isAuthSessionValid()) {
    return null;
  }

  return localStorage.getItem("userId");
};
