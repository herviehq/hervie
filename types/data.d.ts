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

type UserInfo = {
  hervieid: number;
  nombre: string | null;
  id_condicion: number | null;
  codigo_condicion: string | null;
};

type LoginResponse = {
  data: {
    user: {
      id: string | null;
    };
  };
  error: [] | null;
};
