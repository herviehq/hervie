import { users } from '../mocks/users';

export const login = (email: string, pass: string): boolean => {
  const found = users.find(
    (user) => user.email === email && user.pass === pass
  );
  if (found) {
    return true;
  } else {
    return false;
  }
};
