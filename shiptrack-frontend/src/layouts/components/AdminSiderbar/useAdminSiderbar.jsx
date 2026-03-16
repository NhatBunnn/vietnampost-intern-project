import { useAppBase } from "@hooks/index";
import { useFetcher } from "@api/fetcher";
import { useNavigate } from "react-router-dom";

function useAdminSiderbar() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();
  const navigate = useNavigate();

  const logout = async () => {
    setLoading(true);
    try {
      await fetcher({
        url: "/api/v1/auth/logout",
        method: "GET",
        credentials: true,
      });
      navigate("/login");
    } catch (error) {
      showNotification("error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, logout };
}

export default useAdminSiderbar;
