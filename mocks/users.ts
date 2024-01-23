export let users: User[] = [
  {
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

export const signInWithPassword = (email: string, pass: string): boolean => {
  const found = users.find(
    (user) => user.email === email && user.pass === pass
  );
  if (found) {
    return true;
  } else {
    return false;
  }
};
