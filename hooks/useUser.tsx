import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useUser = () => {
  const initialValue = { isLogged: false, firstTime: true };
  const [userData, setUserData] = useState(initialValue);
  const [retrivedFromStorage, setRetrievedFromStorage] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const value = await AsyncStorage.getItem('user');
        if (value) {
          setUserData(JSON.parse(value));
        } else {
          setUserData(initialValue);
        }
        setRetrievedFromStorage(true);
      } catch (error) {
        console.error('AsyncStorage getItem error:', error);
      }
    })();
  }, []);

  // const setNewData = async (data) => {
  //   try {
  //     await AsyncStorage.setItem('user', JSON.stringify(data));
  //     setData(data);
  //   } catch (error) {
  //     console.error('AsyncStorage setItem error:', error);
  //   }
  // };

  const setIsLogged = async (value: boolean) => {
    const newData = { ...userData, isLogged: value };
    try {
      await AsyncStorage.setItem('user', JSON.stringify(newData));
      setUserData(newData);
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  const setFirstTime = async (value: boolean) => {
    const newData = { ...userData, firstTime: value };
    try {
      await AsyncStorage.setItem('user', JSON.stringify(newData));
      setUserData(newData);
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  return { userData, setIsLogged, setFirstTime, retrivedFromStorage };
};
