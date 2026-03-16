import { useFetcher } from "@api/fetcher";
import { useAppBase } from "@hooks/index";
import { useState } from "react";

function useAdminOverviewPage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();
  //state
  const [stats, setStats] = useState({});
  const [recentShipments, setRecentShipments] = useState([]);

  const getDashboardData = async () => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/dashboard",
        method: "GET",
      });

      setStats(response.data);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const getRecentShipments = async () => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/shipments/recent",
        method: "GET",
      });

      setRecentShipments(response.data);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    stats,
    getDashboardData,
    recentShipments,
    getRecentShipments,
  };
}

export default useAdminOverviewPage;
