type LegacyCrit = {
  id_crit: number;
  nombre_crit: string;
};

type ProductInfo = {
  id_producto: number;
  nombre_producto: string;
  marca_producto: string;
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
