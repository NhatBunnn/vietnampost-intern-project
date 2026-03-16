import { useFetcher } from "@api/fetcher";
import { useAppBase } from "@hooks/index";
import { useState } from "react";

function useEditShipmentPage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();

  // state
  const [shipment, setShipment] = useState({});

  const updateShipment = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/shipments",
        method: "PUT",
        data: shipment,
      });

      showNotification("Cập nhật đơn hàng thành công", "success");
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const getByTrackingCode = async (trackingCode) => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: `/api/v1/shipments/tracking-code/${trackingCode}`,
        method: "GET",
      });

      setShipment(response.data);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    shipment,
    updateShipment,
    getByTrackingCode,
  };
}

export default useEditShipmentPage;
