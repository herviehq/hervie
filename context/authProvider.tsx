import {
  AuthTokenResponsePassword,
  WeakPassword,
  AuthError,
  Session,
  User,
} from '@supabase/supabase-js';
import { useContext, useState, useEffect, createContext } from 'react';
import { supabaseClient } from '../supabase/init';
import { signInWithPassword, signOut } from '../supabase/auth';

export type AuthContextType = {
  session: Session | null | undefined;
  user: User | null | undefined;
  signInWithPassword: (
    email: string,
    password: string
  ) => Promise<{
    data:
      | {
          user: User;
          session: Session;
          weakPassword?: WeakPassword | undefined;
        }
      | {
          user: null;
          session: null;
          weakPassword?: null | undefined;
        };
    error: AuthError | null;
  }> | null;
  signOut: () => Promise<{
    error: AuthError | null;
  }> | null;
};

export const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  signInWithPassword: () => null,
  signOut: () => null,
});

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<User | null>();
  const [session, setSession] = useState<Session | null>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const setData = async () => {
      const {
        data: { session },
        error,
      } = await supabaseClient.auth.getSession();
      if (error) throw error;
      if (session) {
        setSession(session);
        setUser(session?.user);
      } else {
        setSession(null);
        setUser(null);
      }
      setLoading(false);
    };

    const { data: listener } = supabaseClient.auth.onAuthStateChange(
      (_event, session) => {
        if (session) {
          setSession(session);
          setUser(session?.user);
        } else {
          setSession(null);
          setUser(null);
        }
        setLoading(false);
      }
    );

    setData();

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);
  const value = {
    session,
    user,
    signOut,
    signInWithPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
