import { apiClient } from "./init";
import { handleError } from "../utils/apiUtils";

const getConditionByCode = async (code: string, accessToken: JWTToken) : Promise<ConditionResponse> => {
  try {
    const { data } = await apiClient.get("/conditions", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params: {
        code: code
      },
    });

    return { data, error: null };
  } catch (error) {
    return handleError(error);
  }
};


export { getConditionByCode };