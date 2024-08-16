import { apiClient } from "./init";
import { handleError } from "../utils/apiUtils";

const getProductByCode = async (code: string, accessToken: JWTToken) : Promise<ProductResponse> => {
  try {
    const { data:apiData } = await apiClient("/products", {
      method: 'get',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params: {
        code: code,
      }
    });
    const data = apiData.data;

    return { data, error: null };
  } catch (error) {
    return handleError(error);
  }
};


export { getProductByCode };