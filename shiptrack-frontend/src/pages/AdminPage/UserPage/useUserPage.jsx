import { useFetcher } from "@api/fetcher";
import { useAppBase } from "@hooks/index";
import { useState } from "react";

function useUserPage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();

  // state
  const [users, setUsers] = useState([]);

  const createUser = async ({ username, password, email, fullName }) => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/auth/register",
        method: "POST",
        data: {
          username,
          password,
          email,
          fullName,
        },
      });

      showNotification("Tạo người dùng thành công", "success");
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const getUsers = async () => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/users",
        method: "GET",
      });

      setUsers(response.data);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createUser,
    users,
    getUsers,
  };
}

export default useUserPage;
