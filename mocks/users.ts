export let users: User[] = [
  {
    id: 'dfasdfa-asdfasfdas-asdfasfdsa-asdfasf-asdfasdf',
    hervieid: 1,
    nombre: 'Tomas',
    email: 'test',
    pass: 'hello',
    id_condicion: 1,
    nombre_condicion: 'Ovo-lacto-vegetariano',
    crits: [
      {
        id_crit: 53,
        nombre_crit: 'Carne vacuna',
      },
    ],
  },
];

export const getUserCritsById = (id: number): UserCrits => {
  const fileteredUsers = users.filter((user) => (user.hervieid = id));
  const { id_condicion, nombre_condicion, crits } = fileteredUsers[0];
  return { id_condicion, nombre_condicion, crits };
};

export const getUserInfoByUUID = (id: string): UserInfo => {
  const fileteredUsers = users.filter((user) => (user.id = id));
  const { hervieid, nombre, id_condicion, nombre_condicion, crits } =
    fileteredUsers[0];
  return { hervieid, nombre, id_condicion, nombre_condicion, crits };
};

export const signInWithPassword = (
  email: string,
  pass: string
): LoginResponse => {
  const filteredUser = users.filter(
    (user) => user.email === email && user.pass === pass
  );
  if (filteredUser.length != 0) {
    return {
      data: {
        user: { id: filteredUser[0].id },
      },
      error: null,
    };
  } else {
    return {
      data: {
        user: {
          id: null,
        },
      },
      error: [],
    };
  }
};
