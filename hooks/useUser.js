import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useUser = () => {
  const initialValue = { isLogged: false };
  const [data, setData] = useState({});
  const [retrivedFromStorage, setRetrievedFromStorage] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const value = await AsyncStorage.getItem('user');
        setData(JSON.parse(value) || initialValue);
        setRetrievedFromStorage(true);
      } catch (error) {
        console.error('AsyncStorage getItem error:', error);
      }
    })();
  }, []);

  const setNewData = async (data) => {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(data));
      setData(data);
    } catch (error) {
      console.error('AsyncStorage setItem error:', error);
    }
  };

  return { data, setNewData, retrivedFromStorage };
};
