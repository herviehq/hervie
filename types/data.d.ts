type Crit = {
  id_crit: number;
  nombre_crit: string;
};

type Product = {
  codigo: number;
  nombre: string;
  marca: string;
  crits: Crit[] | [];
};

type ProductInfo = {
  nombre: string;
  marca: string;
  crits: Crit[];
};

type User = {
  id: string;
  hervieid: number;
  nombre: string;
  email: string;
  pass: string;
  id_condicion: number;
  nombre_condicion: string;
  crits: Crit[];
};

type UserInfo = {
  hervieid: number;
  nombre: string;
  id_condicion: number;
  nombre_condicion: string;
  crits: Crit[];
};

type UserCrits = {
  id_condicion: number;
  nombre_condicion: string;
  crits: Crit[];
};

type LoginResponse = {
  data: {
    user: {
      id: string | null;
    };
  };
  error: [] | null;
};

type AppUser = {
  isLogged: boolean;
  isFirstTime: boolean;
  user: UserInfo | null;
};
