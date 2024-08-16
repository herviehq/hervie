import { useState, useEffect, createContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginWithPassword } from "../services/auth";

export type AuthContextType = {
  session: Session | null | undefined;
  signInWithPassword: (email: string, password: string) => Promise<{
    noUserName: boolean,
    noUserCondition: boolean,
    error: null
  } | {
    error: number
  }> | null;
  signOut: () => Promise<void> | null;
};

export const AuthContext = createContext<AuthContextType>({
  session: null,
  signInWithPassword: () => null,
  signOut: () => null,
});

export const AuthProvider = ({ children }: any) => {
  const [session, setSession] = useState<Session | null>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const setData = async () => {
      try {
        const session = await AsyncStorage.getItem("session");
        if (session) {
          setSession(JSON.parse(session));
        } else {
          setSession(null);
        }
      } catch (error) {
        console.error("AsyncStorage getItem error:", error);
      }
      setLoading(false);
    };

    setData();
  }, []);

  const signInWithPassword = async (email: string, password: string) => {
    const { data, error } = await loginWithPassword(email, password);
    if (!error && data) {
      const session = {
        accessToken: data.accessToken,
        expiryDate: new Date(new Date().setDate(new Date().getDate() + 7)), //El token expira en 7 dias.
      };
      console.log(session);
      try {
        await AsyncStorage.setItem("session", JSON.stringify(session));
        setSession(session);
      } catch (error) {
        console.error("AsyncStorage setItem error:", error);
      }
      const noUserName = data.user.name === null;
      const noUserCondition = data.user.conditionCode === null;
      return { noUserName, noUserCondition, error }
    }
    return { error }
  };

  const signOut = async () => {
    try {
      await AsyncStorage.removeItem("session");
      setSession(null);
    } catch (error) {
      console.error("AsyncStorage removeItem error:", error);
    }
  };

  const value = {
    session,
    signOut,
    signInWithPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
