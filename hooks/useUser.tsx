import { useEffect, useContext } from 'react';
import { UserContext, UserContextType } from '../context/user';
import { AuthContext, AuthContextType } from '../context/authProvider';

export const useUser = () => {
  const {
    crits,
    setCrits,
    userInfo,
    setUserInfo,
    isFirstTime,
    setIsFirstTime,
    setUserName,
    setUserCondition,
    fetchData,
  } = useContext(UserContext) as UserContextType;
  const { user } = useContext(AuthContext) as AuthContextType;

  const disableFirstTime = () => {
    setIsFirstTime(false);
  };

  useEffect(() => {
    if (user) {
      fetchData(user);
    }
  }, [user]);

  const updateUserName = async (name: string) => {
    if (user) {
      return await setUserName(user, name);
    }
  };

  const updateUserCondition = async (conditionId: number) => {
    if (user) {
      return await setUserCondition(user, conditionId);
    }
  };

  return {
    crits,
    userInfo,
    isFirstTime,
    disableFirstTime,
    updateUserName,
    updateUserCondition,
  };
};
