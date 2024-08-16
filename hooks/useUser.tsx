import { useEffect, useContext } from 'react';
import { UserContext, UserContextType } from '../context/userProvider';
import { AuthContext, AuthContextType } from '../context/authProvider';

export const useUser = () => {
  const {
    condition,
    user,
    isFirstTime,
    setIsFirstTime,
    setUserName,
    setUserCondition,
    fetchData,
  } = useContext(UserContext) as UserContextType;
  const { session } = useContext(AuthContext) as AuthContextType;

  const disableFirstTime = () => {
    setIsFirstTime(false);
  };

  useEffect(() => {
    let token = null;
    if (session) {
      token = session.accessToken;
    }
    fetchData(token);
  }, [session]);

  const updateUserName = async (name: string) => {
    if (session) {
      return await setUserName(name, session.accessToken);
    }
  };

  const updateUserCondition = async (conditionCode: string) => {
    if (session) {
      return await setUserCondition(conditionCode, session.accessToken);
    }
  };

  return {
    condition,
    user,
    isFirstTime,
    disableFirstTime,
    updateUserName,
    updateUserCondition,
  };
};
