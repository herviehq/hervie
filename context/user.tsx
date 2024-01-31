import {
  ReactNode,
  createContext,
  useState,
  useContext,
  useEffect,
} from 'react';
import { AuthContext, AuthContextType } from './authProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUserCritsByUUID, getUserInfoByUUID } from '../supabase/user';
import { User } from '@supabase/supabase-js';

export type UserContextType = {
  crits: Crit[] | null;
  setCrits: (value: Crit[]) => void;
  userInfo: UserInfo | null;
  setUserInfo: (value: UserInfo) => void;
  isFirstTime: boolean | null;
  setIsFirstTime: (value: boolean) => void;
  fetchData: (user: User) => void;
};

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [crits, setCrits] = useState<Crit[] | null>(null);
  const [isFirstTime, setIsFirstTime] = useState<boolean | null>(null);

  const fetchUserInfo = async (user: User) => {
    if (user) {
      const { data, error } = await getUserInfoByUUID(user.id);
      if (!error) {
        setUserInfo(data);
        await AsyncStorage.setItem('userInfo', JSON.stringify(data));
      }
    }
  };

  const fetchUserCrits = async (user: User) => {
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

  const fetchData = (user: User) => {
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
        fetchData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
