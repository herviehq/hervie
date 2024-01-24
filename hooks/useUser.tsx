import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  signInWithPassword,
  getUserCritsById,
  getUserInfoByUUID,
} from '../mocks/supabase';

export const useUser = () => {
  const initialValue: AppUser = {
    isLogged: false,
    isFirstTime: true,
    user: null,
  };

  const [userData, setUserData] = useState(initialValue);

  useEffect(() => {
    (async () => {
      try {
        const value = await AsyncStorage.getItem('user');
        if (value) {
          setUserData(JSON.parse(value));
        } else {
          setUserData(initialValue);
        }
        // setRetrievedFromStorage(true);
      } catch (error) {
        console.error('AsyncStorage getItem error:', error);
      }
    })();
  }, []);

  const setIsLogged = async (value: boolean) => {
    const newData = { ...userData, isLogged: value };
    try {
      await AsyncStorage.setItem('user', JSON.stringify(newData));
      setUserData(newData);
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  const setUserInfo = async (value: UserInfo) => {
    const newData = { ...userData, user: value };
    try {
      await AsyncStorage.setItem('user', JSON.stringify(newData));
      setUserData(newData);
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  const loginWithPassword = (email: string, pass: string) => {
    const { data, error } = signInWithPassword(email, pass);
    if (!error) {
      if (data.user.id) {
        const userInfo = getUserInfoByUUID(data.user.id);
        setUserInfo(userInfo);
        setIsLogged(true);
      }
      return true;
    } else {
      return false;
    }
  };

  const userInfo = () => {
    return userData.user;
  };

  const isLogged = () => {
    return userData.isLogged;
  };

  const isFirstTime = () => {
    return userData.isFirstTime;
  };

  const setIsFirstTime = async (value: boolean) => {
    const newData = { ...userData, isFirstTime: value };
    try {
      await AsyncStorage.setItem('user', JSON.stringify(newData));
      setUserData(newData);
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  return { loginWithPassword, userInfo, isLogged, isFirstTime, setIsFirstTime };
};
