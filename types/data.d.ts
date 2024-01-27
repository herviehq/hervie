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
  nombre: string | null;
  email: string;
  pass: string;
  id_condicion: number | null;
  nombre_condicion: string | null;
  crits: Crit[] | null;
};

type UserInfo = {
  hervieid: number;
  nombre: string | null;
  id_condicion: number | null;
  nombre_condicion: string | null;
  crits: Crit[] | null;
};

type UserCrits = {
  id_condicion: number | null;
  nombre_condicion: string | null;
  crits: Crit[] | null;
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
