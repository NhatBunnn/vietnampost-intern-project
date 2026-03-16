import { useFetcher } from "@api/fetcher";
import useAppBase from "@hooks/useAppBase";
import { useState } from "react";

function useCustomerPage() {
  // Hook
  const { loading, setLoading, showNotification } = useAppBase();
  const { fetcher } = useFetcher();
  // State
  const [customers, setCustomers] = useState([]);
  const [pagination, setPagination] = useState({});

  const getCustomers = async ({ keyword }) => {
    try {
      setLoading(true);

      const response = await fetcher({
        url: "/api/v1/customers",
        method: "GET",
        params: {
          keyword,
        },
      });

      setCustomers(response.data);
      setPagination(response.pagination);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    customers,
    pagination,
    getCustomers,
  };
}

export default useCustomerPage;
