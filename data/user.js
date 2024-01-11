import { users } from '../mocks/users';

export const login = (email, pass) => {
  const found = users.find(
    (user) => user.email === email && user.pass === pass
  );
  if (found) {
    return true;
  } else {
    return false;
  }
};
