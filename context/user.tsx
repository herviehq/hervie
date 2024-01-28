import { ReactNode, createContext, useState } from 'react';

export type UserContextType = {
  userInfo: UserInfo | null;
  setUserInfo: (value: UserInfo) => void;
  isFirstTime: boolean | null;
  setIsFirstTime: (value: boolean) => void;
};

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isFirstTime, setIsFirstTime] = useState<boolean | null>(null);

  return (
    <UserContext.Provider
      value={{
        userInfo,
        setUserInfo,
        isFirstTime,
        setIsFirstTime,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
