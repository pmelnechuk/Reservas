import React, { createContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import type { User } from '../types';
import { supabase } from '../lib/supabaseClient';
import type { Session } from '@supabase/supabase-js';


interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isVerified: boolean;
  loading: boolean;
  login: (email: string, pass: string) => Promise<{ error: Error | null }>;
  register: (email: string, pass: string, name: string, phone: string) => Promise<{ error: Error | null }>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
  setRegisteringFlag: () => void;
  clearRegisteringFlag: () => void;
}

// Export AuthContext so it can be imported in other files, like hooks/useAuth.ts.
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const isRegisteringRef = useRef(false);

  useEffect(() => {
    const getInitialSession = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        updateUserFromSession(session);
        setLoading(false);
    };
    
    getInitialSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        // If we are in the special registration flow, ignore the transient logged-in state to prevent UI flicker.
        if (isRegisteringRef.current && session) {
            return;
        }
        updateUserFromSession(session);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);
  
  const updateUserFromSession = (session: Session | null) => {
      if (session?.user) {
        const appUser: User = {
          id: session.user.id,
          email: session.user.email!,
          isVerified: !!session.user.email_confirmed_at,
          name: session.user.user_metadata.full_name || session.user.email,
          phone: session.user.user_metadata.phone || '',
        };
        setUser(appUser);
      } else {
        setUser(null);
      }
  }

  const login = useCallback(async (email: string, pass: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
    return { error };
  }, []);

  const register = useCallback(async (email: string, pass: string, name: string, phone: string) => {
    const { error } = await supabase.auth.signUp({ 
        email, 
        password: pass,
        options: {
            data: {
                full_name: name,
                phone: phone,
            },
            emailRedirectTo: window.location.origin
        }
    });
    return { error };
  }, []);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);
  
  const resetPassword = useCallback(async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin,
    });
    return { error };
  }, []);

  const setRegisteringFlag = useCallback(() => {
    isRegisteringRef.current = true;
  }, []);

  const clearRegisteringFlag = useCallback(() => {
    isRegisteringRef.current = false;
  }, []);


  const isAuthenticated = !!user;
  const isVerified = user?.isVerified || false;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isVerified, loading, login, register, logout, resetPassword, setRegisteringFlag, clearRegisteringFlag }}>
      {children}
    </AuthContext.Provider>
  );
};