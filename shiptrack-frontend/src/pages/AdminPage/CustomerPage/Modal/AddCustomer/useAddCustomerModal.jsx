import { useFetcher } from "@api/fetcher";
import useAppBase from "@hooks/useAppBase";
import { useState } from "react";

function useAddCustomerModal(onSuccess) {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();
  // State
  const [newCustomer, setNewCustomer] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
  });

  const createCustomer = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/customers",
        method: "POST",
        data: newCustomer,
      });

      showNotification("Thêm khách hàng thành công", "success");
      setNewCustomer({
        fullName: "",
        phone: "",
        email: "",
        address: "",
      });
      onSuccess();
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    newCustomer,
    setNewCustomer,
    createCustomer,
  };
}

export default useAddCustomerModal;
