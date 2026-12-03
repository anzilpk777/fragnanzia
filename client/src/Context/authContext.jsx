import { createContext, useState } from "react";

export const AuthContext = createContext();

const getStoredAuth = () => {
    const accessToken = localStorage.getItem("authToken") || localStorage.getItem("accessToken");
    const image = localStorage.getItem("profileImage");
    const name = localStorage.getItem("name");
    const role = localStorage.getItem("role");
    const id = localStorage.getItem("userId");

    if (!accessToken) {
        return {};
    }

    return { accessToken, role, image, name, id };
};

export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState(getStoredAuth);

    return (
        <AuthContext.Provider value={{ auth, setAuth }}>
            {children}
        </AuthContext.Provider>
    );
};
