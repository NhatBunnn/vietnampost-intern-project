import { useFetcher } from "@api/fetcher";
import { useAppBase } from "@hooks/index";
import { useNavigate } from "react-router-dom";

function useLoginPage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();
  const navigate = useNavigate();

  // state

  const login = async (username, password) => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/auth/login",
        method: "POST",
        credentials: true,
        data: {
          username,
          password,
        },
      });

      showNotification("Đăng nhập thành công", "success");
      navigate("/admin");
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    login,
  };
}

export default useLoginPage;
