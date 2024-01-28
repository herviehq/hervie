import { useEffect, useContext } from 'react';
import { UserContext, UserContextType } from '../context/user';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { signInWithPassword, getUserInfoByUUID } from '../mocks/supabase';

export const useUser = () => {
  const { userInfo, setUserInfo, isFirstTime, setIsFirstTime } = useContext(
    UserContext
  ) as UserContextType;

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

  const updateIsFirstTimeOnAsyncStorage = async (value: boolean) => {
    try {
      await AsyncStorage.setItem('isFirstTime', JSON.stringify(value));
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  useEffect(() => {
    getIsFirstTimeFromAsyncStorage();
  }, []);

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
    isFirstTime,
    disableFirstTime,
    getUserCrits,
  };
};
