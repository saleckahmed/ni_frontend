import { useEffect, useState } from "react";
import apiClient from "../services/apiService";

export default function useFetch(url) {
  const [data, setData] = useState();
  const [error, setError] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiClient.get(url);
        setIsLoading(false);
        setData(response.data);
        console.log(response.data);
      } catch (err) {
        setError(err);
        console.error("error fetching data: ", err.response);
        setIsLoading(false);
      }
    };
    fetchData();
  }, [url]);

  return { data, error, isLoading };
}
