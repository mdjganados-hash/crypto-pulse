import { useState, useEffect } from "react";
import { useCrypto } from "../context/CryptoContext";

export const useFetchCrypto = () => {
  const { setCoins, currency } = useCrypto();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMarket = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `/api/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=10&page=1`
        );

        if (!res.ok) throw new Error("API Error");

        const data = await res.json();

        // Artificial 0.5 sec delay for visible loading
        setTimeout(() => {
          setCoins(data);
          setLoading(false);
        }, 500);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMarket();
  }, [currency, setCoins]);

  return { loading, error };
};