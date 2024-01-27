import { useEffect, useContext } from 'react';
import { UserContext, UserContextType } from '../context/user';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  signInWithPassword,
  getUserCritsById,
  getUserInfoByUUID,
} from '../mocks/supabase';

export const useUser = () => {
  const {
    userInfo,
    setUserInfo,
    isLogged,
    setIsLogged,
    isFirstTime,
    setIsFirstTime,
  } = useContext(UserContext) as UserContextType;

  const getUserInfoFromAsyncStorage = async () => {
    try {
      const value = await AsyncStorage.getItem('user');
      if (value) {
        setUserInfo(JSON.parse(value));
      }
    } catch (error) {
      console.error('AsyncStorage getItem error:', error);
    }
  };

  const getIsLoggedFromAsyncStorage = async () => {
    try {
      const value = await AsyncStorage.getItem('isLogged');
      if (value) {
        setIsLogged(JSON.parse(value));
      } else {
        setIsLogged(false);
        updateIsLoggedOnAsyncStorage(false);
      }
    } catch (error) {
      console.error('AsyncStorage getItem error:', error);
    }
  };

  const getIsFirstTimeFromAsyncStorage = async () => {
    try {
      const value = await AsyncStorage.getItem('isFirstTime');
      if (value) {
        setIsFirstTime(JSON.parse(value));
      } else {
        setIsFirstTime(true);
        updateIsFirstTimeOnAsyncStorage(true);
      }
    } catch (error) {
      console.error('AsyncStorage getItem error:', error);
    }
  };

  const updateIsLoggedOnAsyncStorage = async (value: boolean) => {
    try {
      await AsyncStorage.setItem('isLogged', JSON.stringify(value));
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  const updateIsFirstTimeOnAsyncStorage = async (value: boolean) => {
    try {
      await AsyncStorage.setItem('isFirstTime', JSON.stringify(value));
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  useEffect(() => {
    getUserInfoFromAsyncStorage();
    getIsLoggedFromAsyncStorage();
    getIsFirstTimeFromAsyncStorage();
  }, []);

  const loginWithPassword = (email: string, pass: string) => {
    const { data, error } = signInWithPassword(email, pass);
    if (!error) {
      if (data.user.id) {
        const userInfo = getUserInfoByUUID(data.user.id);
        setUserInfo(userInfo);
        setIsLogged(true);
        updateIsLoggedOnAsyncStorage(true);
      }
      return true;
    } else {
      return false;
    }
  };

  const logout = () => {
    setIsLogged(false);
    updateIsLoggedOnAsyncStorage(false);
  };

  const disableFirstTime = () => {
    setIsFirstTime(false);
    updateIsFirstTimeOnAsyncStorage(false);
  };

  const getUserCrits = () => {
    if (userInfo) {
      return userInfo.crits;
    } else return null;
  };

  return {
    userInfo,
    isLogged,
    isFirstTime,
    loginWithPassword,
    disableFirstTime,
    getUserCrits,
    logout,
  };
};
