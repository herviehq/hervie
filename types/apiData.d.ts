type Condition = {
  id: number;
  code: string;
  crits: Crit[];
};

type Crit = {
  id: number;
  name: string;
};

type Product = {
  id: number;
  createdAt: Date;
  code: string;
  name: string;
  brand: string;
  crits: Crit[];
};

type User = {
  uuid: string;
  hervieid: number;
  createdAt: Date;
  name?: string;
  email: string;
  conditionId?: number;
};

type AuthResponse = {
  data: User | {};
  error: number | null;
}