import { apiClient } from "./init";
import { handleError } from "../utils/apiUtils";

const getProductByCode = async (code: string, accessToken: JWTToken) : Promise<ProductResponse> => {
  try {
    const { data } = await apiClient.get("/products", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params: {
        code: code,
      }
    });

    return { data, error: null };
  } catch (error) {
    return handleError(error);
  }
};


export { getProductByCode };