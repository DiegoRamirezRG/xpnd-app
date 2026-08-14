import { useEffect, useState, type ReactNode } from "react";
import { AuthContext, type AuthContextModel } from "./AuthContext";
import type { User, Session } from "@supabase/supabase-js";

export interface AuthContextProviderModel {
    children: ReactNode;
}

export const AuthContextProvider = ({ children }: AuthContextProviderModel) => {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            setIsLoading(false);
        }

        initializeAuth();
    }, []);
    

    const values: AuthContextModel = {
        user,
        session,
        isLoading,
        isAuthenticated: user !== null,
    }

    return (
        <AuthContext.Provider value={ values }>
            { children }
        </AuthContext.Provider>
    );
}