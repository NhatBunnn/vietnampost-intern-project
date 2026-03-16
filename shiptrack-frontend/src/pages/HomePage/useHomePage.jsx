import { useFetcher } from "@api/fetcher";
import { useAppBase } from "@hooks/index";
import { useState } from "react";

function useHomePage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();

  // State
  const [tracking, setTracking] = useState([]);
  const [shipment, setShipment] = useState({});

  const getTrackingByShipmentCode = async (shipmentCode) => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: `/api/v1/shipments/${shipmentCode}/tracking`,
        method: "GET",
      });

      setTracking(response.data);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const getShipmentByTrackingCode = async (trackingCode) => {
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
    getTrackingByShipmentCode,
    getShipmentByTrackingCode,
    shipment,
    tracking,
    loading,
  };
}

export default useHomePage;
