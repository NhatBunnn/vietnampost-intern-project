import { useFetcher } from "@api/fetcher";
import { useAppBase } from "@hooks/index";
import { useState } from "react";

function useShipmentPage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();

  // state
  const [shipments, setShipments] = useState([]);
  const [pagination, setPagination] = useState();

  const getShipments = async ({ keyword, status }) => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/shipments",
        method: "GET",
        params: {
          keyword,
          status,
        },
      });

      setShipments(response.data);
      setPagination(response.pagination);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const updateShipmentStatus = async (id, status, location) => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: `/api/v1/shipments/${id}/status`,
        method: "PUT",
        data: { status, currentLocation: location },
      });

      showNotification("Cập nhật trạng thái đơn hàng thành công", "success");

      setShipments((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status, currentLocation: location }
            : item,
        ),
      );
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return { getShipments, shipments, loading, pagination, updateShipmentStatus };
}

export default useShipmentPage;
