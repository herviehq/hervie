import { ReactNode, createContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getUserCritsByUUID,
  getUserInfoByUUID,
  updateUserConditionByUUID,
  updateUserNameByUUID,
} from '../supabase/user';
import { PostgrestError, User } from '@supabase/supabase-js';

export type UserContextType = {
  crits: LegacyCrit[] | null | undefined;
  setCrits: (value: LegacyCrit[]) => void;
  userInfo: UserInfo | null | undefined;
  setUserInfo: (value: UserInfo) => void;
  isFirstTime: boolean | null;
  setIsFirstTime: (value: boolean) => void;
  setUserName: (user: User, name: string) => Promise<PostgrestError | null>;
  setUserCondition: (
    user: User,
    conditionId: number
  ) => Promise<PostgrestError | null>;
  fetchData: (user: User | null | undefined) => void;
};

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [userInfo, setUserInfo] = useState<UserInfo | null>();
  const [crits, setCrits] = useState<LegacyCrit[] | null>();
  const [isFirstTime, setIsFirstTime] = useState<boolean | null>(null);

  const fetchUserInfo = async (user: User | null | undefined) => {
    if (user) {
      const { data, error } = await getUserInfoByUUID(user.id);
      if (!error) {
        setUserInfo(data);
        await AsyncStorage.setItem('userInfo', JSON.stringify(data));
      }
    }
    if (user === null) {
      setUserInfo(null);
    }
  };

  const fetchUserCrits = async (user: User | null | undefined) => {
    if (user) {
      const { data, error } = await getUserCritsByUUID(user.id);
      if (!error) {
        setCrits(data);
        await AsyncStorage.setItem('crits', JSON.stringify(data));
      }
    }
  };

  const updateIsFirstTime = async (value: boolean) => {
    try {
      await AsyncStorage.setItem('isFirstTime', JSON.stringify(value));
      setIsFirstTime(value);
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  const getIsFirstTime = async () => {
    try {
      const value = await AsyncStorage.getItem('isFirstTime');
      if (value) {
        updateIsFirstTime(JSON.parse(value));
      } else {
        updateIsFirstTime(true);
      }
    } catch (error) {
      console.error('AsyncStorage getItem error:', error);
    }
  };

  const updateUserName = async (user: User, name: string) => {
    const { error } = await updateUserNameByUUID(user.id, name);
    if (!error) {
      fetchUserInfo(user);
    }
    return error;
  };

  const updateUserCondition = async (user: User, conditionId: number) => {
    const { error } = await updateUserConditionByUUID(user.id, conditionId);
    if (!error) {
      if (!error) {
        fetchUserInfo(user);
      }
    }
    return error;
  };

  const fetchData = (user: User | null | undefined) => {
    if (!userInfo) {
      fetchUserInfo(user);
    }
    if (!crits) {
      fetchUserCrits(user);
    }
    getIsFirstTime();
  };

  return (
    <UserContext.Provider
      value={{
        crits,
        setCrits,
        userInfo,
        setUserInfo,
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
