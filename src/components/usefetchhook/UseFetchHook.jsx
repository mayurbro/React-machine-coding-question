import { useEffect, useState } from "react";

export default function UseFetchHook(url, options = {}) {
  const [data, setData] = useState();
  const [pending, setPending] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  async function fetchData() {
    try {
      setPending(true);
      const response = await fetch(url, { ...options });
      const products = await response.json();
      setData(products.products);
      setPending(false);
    } catch (error) {
      setPending(false);
      setErrorMsg(error.Message);
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData(url);
  }, [url]);
  return { data, pending, errorMsg };
}
