import { apiClient } from "./init";
import { handleError } from "../utils/apiUtils";

const loginWithPassword = async (email: string, password: string) : Promise<AuthResponse> => {
  try {
    const { data } = await apiClient.post("/auth/login", {
      email: email,
      password: password,
    });

    return { data, error: null };
  } catch (error) {
    return handleError(error);
  }
};

const register = async (email: string, password: string) => {
  try {
    const { data } = await apiClient.post("/auth/register", {
      email: email,
      password: password,
    });

    return { data, error: null };
  } catch (error) {
    return handleError(error)
  }
}


export { loginWithPassword, register };