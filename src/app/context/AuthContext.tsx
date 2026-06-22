"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import * as api from "../utils/api";

export type UserRole = "brand" | "influencer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  profilePicture?: string;
  phone?: string;
  profileCompleted?: boolean;
  agreedToTerms?: boolean;
  agreedToPrivacy?: boolean;
  // Brand-specific fields
  companyName?: string;
  industry?: string;
  website?: string;
  brandContactEmail?: string;
  // Influencer-specific fields
  bio?: string;
  location?: string;
  category?: string;
  followers?: string;
  ratePerPost?: string;
  currency?: string;
  gender?: string;
  username?: string;
  socialLinks?: { platformId: string; url: string }[];
  platformFollowers?: { platformId: string; followers: string }[];
  portfolio?: any[];
  contentSpecialties?: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole, profileData?: Partial<User>) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  isLoading: boolean;
  isSessionValidated: boolean;
}

const defaultAuthContext: AuthContextType = {
  user: null,
  isAuthenticated: false,
  login: async () => {},
  signup: async () => {},
  logout: async () => {},
  updateProfile: () => {},
  isLoading: true,
  isSessionValidated: false,
};

const AuthContext = createContext<AuthContextType>(defaultAuthContext);

// Mock Supabase Auth client to prevent compile/runtime dependencies on server config
export const supabase = {
  auth: {
    getSession: async () => {
      if (typeof window === "undefined") return { data: { session: null }, error: null };
      const session = localStorage.getItem("flubn_session");
      if (session) {
        try {
          const parsed = JSON.parse(session);
          return { data: { session: { access_token: parsed.access_token, user: { id: "mock_id" } } }, error: null };
        } catch {
          return { data: { session: null }, error: null };
        }
      }
      return { data: { session: null }, error: null };
    },
    onAuthStateChange: (cb: any) => {
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
    signOut: async () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("flubn_session");
        localStorage.removeItem("flubn_user");
      }
      return { error: null };
    },
    updateUser: async () => ({ data: { user: {} }, error: null }),
    setSession: async () => ({ data: { session: {} }, error: null })
  }
} as any;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSessionValidated, setIsSessionValidated] = useState(false);

  // Initialize and check cached user
  useEffect(() => {
    const initAuth = async () => {
      try {
        const cachedUser = localStorage.getItem("flubn_user");
        if (cachedUser) {
          try {
            setUser(JSON.parse(cachedUser) as User);
          } catch { /* ignore */ }
        }

        const session = localStorage.getItem("flubn_session");
        if (!session && cachedUser) {
          setUser(null);
          localStorage.removeItem("flubn_user");
        }

        setIsSessionValidated(true);
      } catch {
        setIsSessionValidated(true);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string, role: UserRole) => {
    setIsLoading(true);
    try {
      const result = await api.login({ email, password });
      if (!result || !result.user) {
        throw new Error("Invalid login credentials.");
      }

      if (result.user.role !== role) {
        throw new Error(`This account is registered as "${result.user.role}". Please select the "${result.user.role}" tab.`);
      }

      setUser(result.user);
      localStorage.setItem("flubn_user", JSON.stringify(result.user));
      localStorage.setItem("flubn_session", JSON.stringify(result.session));
    } catch (err: any) {
      setIsLoading(false);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string, role: UserRole, profileData?: Partial<User>) => {
    setIsLoading(true);
    try {
      const result = await api.signup({
        email,
        password,
        name,
        role,
        profileData: {
          profileCompleted: true,
          agreedToTerms: true,
          agreedToPrivacy: true,
          ...profileData
        }
      });

      if (result.error) {
        throw new Error(result.error);
      }

      setUser(result.user);
      localStorage.setItem("flubn_user", JSON.stringify(result.user));
      localStorage.setItem("flubn_session", JSON.stringify(result.session));
    } catch (err: any) {
      setIsLoading(false);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem("flubn_user");
    localStorage.removeItem("flubn_session");
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = await api.updateProfile(updates);
    if (updatedUser) {
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateProfile,
        isLoading,
        isSessionValidated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}