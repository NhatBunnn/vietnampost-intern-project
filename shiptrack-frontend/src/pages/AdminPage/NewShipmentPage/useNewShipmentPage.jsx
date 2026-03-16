import { useFetcher } from "@api/fetcher";
import useAppBase from "@hooks/useAppBase";
import { useState } from "react";
import useCustomerPage from "../CustomerPage/useCustomerPage";

function useNewShipmentPage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();
  const { customers, getCustomers } = useCustomerPage();

  // State
  const [shipment, setShipment] = useState({});

  const createShipment = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/shipments",
        method: "POST",
        data: shipment,
      });

      showNotification("Tạo đơn hàng thành công", "success");
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    customers,
    createShipment,
    getCustomers,
    shipment,
    setShipment,
  };
}

export default useNewShipmentPage;
