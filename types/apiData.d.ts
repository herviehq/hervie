type Condition = {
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
  conditionCode?: string;
};

type JWTToken = string;

type Session = {
  accessToken: JWTToken;
  expiryDate: Date;
}

type LoginResponse =
  | {
      data: {
        user: User;
        accessToken: JWTToken;
      };
      error: null;
    }
  | {
      data: null;
      error: number;
    };

type RegisterResponse =
  | {
      data: {
        user: User;
      };
      error: null;
    }
  | {
      data: null;
      error: number;
    };

type ProductResponse =
  | {
      data: {
        product: Product;
      };
      error: null;
    }
  | {
      data: null;
      error: number;
    };

type UserResponse =
  | {
      data: {
        user: User;
      };
      error: null;
    }
  | {
      data: null;
      error: number;
    };

type ConditionResponse =
  | {
      data: {
        condition: Condition;
      };
      error: null;
    }
  | {
      data: null;
      error: number;
    };

type UserUpdateData = {
  name?: string;
  email?: string;
  conditionCode?: string;
}