"use client";
// ======================== Imports ========================
import { createContext, useContext, useState, useEffect } from "react";
// import { useUser } from "@civic/auth/react";

// ======================== Create Context ========================
const AuthUserContext = createContext();

export function useRajAuth() {
    const [LoggedInUserData, setLoggedInUserData] = useState({
        name: "Demo User",
        email: "demo@example.com",
        age: 28,
        annualIncome: 50000,
        riskTolerance: "Medium"
    });
    const [FirstLoader, setFirstLoader] = useState(false);

    return {
        LoggedInUserData, setLoggedInUserData,
        FirstLoader, setFirstLoader
    };
}

// ======================== Auth Provider ========================
export const AuthUserProvider = ({ children }) => {
    const auth = useRajAuth();
    return <AuthUserContext.Provider value={auth}>{children}</AuthUserContext.Provider>;
};

export const useAuth = () => useContext(AuthUserContext);
