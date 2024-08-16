import { apiClient } from "./init";
import { handleError } from "../utils/apiUtils";

const loginWithPassword = async (email: string, password: string) : Promise<LoginResponse> => {
  try {
    const { data:apiData } = await apiClient.post("/auth/login", {
      email: email,
      password: password,
    });
    const data = apiData.data;

    return { data, error: null };
  } catch (error) {
    return handleError(error);
  }
};

const register = async (email: string, password: string) : Promise<RegisterResponse> => {
  try {
    const { data:apiData } = await apiClient.post("/auth/register", {
      email: email,
      password: password,
    });
    const data = apiData.data;

    return { data, error: null };
  } catch (error) {
    return handleError(error)
  }
}


export { loginWithPassword, register };