import { apiClient } from "./init";
import { handleError } from "../utils/apiUtils";

const getCurrentUser = async (accessToken: JWTToken) : Promise<UserResponse> => {
  try {
    const { data:apiData } = await apiClient("/users/me", {
      method: 'get',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    const data = apiData.data;

    return { data, error: null };
  } catch (error) {
    return handleError(error);
  }
};

const updateCurrentUser = async (updateData: UserUpdateData, accessToken: JWTToken) : Promise<UserResponse> => {
  try {
    const { data:apiData } = await apiClient("/users/me", {
      method: 'patch',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      data: updateData,
    });
    const data = apiData.data;

    return { data, error: null };
  } catch (error) {
    console.log(error);
    return handleError(error);
  }
};


export { getCurrentUser, updateCurrentUser };