import { ReactNode, createContext, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCurrentUser, updateCurrentUser } from "../services/users";
import { getConditionByCode } from "../services/conditions";

export type UserContextType = {
  condition: Condition | null | undefined;

  user: User | null | undefined;

  isFirstTime: boolean | null;
  setIsFirstTime: (value: boolean) => void;

  setUserName: (
    name: string,
    accessToken: JWTToken
  ) => Promise<{error: number | null}> | undefined;

  setUserCondition: (
    conditionCode: string,
    accessToken: JWTToken
  ) => Promise<{error: number | null}> | undefined;

  fetchData: (accessToken: JWTToken | null) => void;
};

export const UserContext = createContext<UserContextType>({
  condition: null,
  user: null,
  isFirstTime: null,
  setIsFirstTime: ()=>undefined,
  setUserName: ()=>undefined,
  setUserCondition: ()=>undefined,
  fetchData: ()=>undefined,
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>();
  const [condition, setCondition] = useState<Condition | null>();
  const [isFirstTime, setIsFirstTime] = useState<boolean | null>(null);


  const fetchUserInfo = async (accessToken: JWTToken | null) => {
    if (accessToken) {
      const { data, error } = await getCurrentUser(accessToken);
      if (!error && data) {
        try {
          await AsyncStorage.setItem("user", JSON.stringify(data.user));
          setUser(data.user);
        } catch (error) {
          console.error("AsyncStorage setItem error:", error);
        }
      }
    }
    if (accessToken === null) {
      setUser(null);
    }
  };

  const fetchCondition = async (accessToken: JWTToken | null) => {
    if (accessToken && user?.conditionCode) {
      const { data, error } = await getConditionByCode(user.conditionCode, accessToken);
      if (!error && data) {
        try {
          await AsyncStorage.setItem("condition", JSON.stringify(data.condition));
          setCondition(data.condition);
        } catch (error) {
          console.error("AsyncStorage setItem error:", error);
        }
      }
    }
  };

  const updateIsFirstTime = async (value: boolean) => {
    try {
      await AsyncStorage.setItem("isFirstTime", JSON.stringify(value));
      setIsFirstTime(value);
    } catch (error) {
      console.error("AsyncStorage setItem error:", error);
    }
  };

  const getIsFirstTime = async () => {
    try {
      const value = await AsyncStorage.getItem("isFirstTime");
      if (value) {
        updateIsFirstTime(JSON.parse(value));
      } else {
        updateIsFirstTime(true);
      }
    } catch (error) {
      console.error("AsyncStorage getItem error:", error);
    }
  };

  const updateUserName = async (name: string, accessToken: JWTToken | null) => {
    console.log(accessToken);
    if (accessToken) {
      const { data, error } = await updateCurrentUser({ name: name }, accessToken);
      if (!error && data) {
        try {
          await AsyncStorage.setItem("user", JSON.stringify(data.user));
          setUser(data.user);
        } catch (error) {
          console.error("AsyncStorage setItem error:", error);
        }
      }
      return { error };
    }
    return { error:99 };
  };

  const updateUserCondition = async (conditionCode: string, accessToken: JWTToken | null) => {
    if (accessToken) {
      const { error } = await updateCurrentUser({ conditionCode: conditionCode }, accessToken);
      if (!error) {
        fetchUserInfo(accessToken);
      }
      return { error };
    }
    return { error:99 };
  };

  const fetchData = (accessToken: JWTToken | null) => {
    if (!user) {
      fetchUserInfo(accessToken);
    }
    if (!condition) {
      fetchCondition(accessToken);
    }
    getIsFirstTime();
  };

  return (
    <UserContext.Provider
      value={{
        condition,
        user,
        isFirstTime,
        setIsFirstTime: updateIsFirstTime,
        setUserName: updateUserName,
        setUserCondition: updateUserCondition,
        fetchData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
