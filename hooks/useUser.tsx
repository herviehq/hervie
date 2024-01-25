import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  signInWithPassword,
  getUserCritsById,
  getUserInfoByUUID,
} from '../mocks/supabase';

export const useUser = () => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isLogged, setIsLogged] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState(true);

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
        setUserInfo(JSON.parse(value));
      }
    } catch (error) {
      console.error('AsyncStorage getItem error:', error);
    }
  };

  const getIsFirstTimeFromAsyncStorage = async () => {
    try {
      const value = await AsyncStorage.getItem('isFirstTime');
      if (value) {
        setUserInfo(JSON.parse(value));
      }
    } catch (error) {
      console.error('AsyncStorage getItem error:', error);
    }
  };

  const updateIsLoggedOnAsyncStorage = async () => {
    try {
      await AsyncStorage.setItem('isLogged', JSON.stringify(isLogged));
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  const updateIsFirstTimeOnAsyncStorage = async () => {
    try {
      await AsyncStorage.setItem('isFirstTime', JSON.stringify(isFirstTime));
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
        updateIsLoggedOnAsyncStorage();
      }
      return true;
    } else {
      return false;
    }
  };

  const disableFirstTime = () => {
    setIsFirstTime(false);
    updateIsFirstTimeOnAsyncStorage();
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
  };
};
