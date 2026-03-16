import { useToken } from "@context/AuthProvider/TokenContext";
import axiosClient from "./axiosClient";

export const useFetcher = () => {
  const { getToken } = useToken();

  const fetcher = async ({
    url,
    method = "get",
    params,
    data,
    signal,
    credentials = false,
  }) => {
    try {
      const token = await getToken();

      const response = await axiosClient({
        url,
        method,
        params,
        data,
        signal,
        withCredentials: credentials,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  };

  return { fetcher };
};
