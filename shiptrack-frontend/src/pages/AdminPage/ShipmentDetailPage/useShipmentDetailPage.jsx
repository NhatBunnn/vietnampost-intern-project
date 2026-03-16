import { useFetcher } from "@api/fetcher";
import { useAppBase } from "@hooks/index";
import { useState } from "react";

function useShipmentDetailPage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();
  // State
  const [shipment, setShipment] = useState();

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
    getByTrackingCode,
    shipment,
  };
}

export default useShipmentDetailPage;
