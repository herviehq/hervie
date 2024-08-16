import { apiClient } from "./init";
import { handleError } from "../utils/apiUtils";

const getConditionByCode = async (code: string, accessToken: JWTToken) : Promise<ConditionResponse> => {
  try {
    const { data:apiData } = await apiClient("/conditions", {
      method: 'get',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params: {
        code: code
      },
    });
    const data = apiData.data;

    return { data, error: null };
  } catch (error) {
    return handleError(error);
  }
};


export { getConditionByCode };