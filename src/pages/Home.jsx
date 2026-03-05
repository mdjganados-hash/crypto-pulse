import { useRef, useEffect } from "react";
import { useCrypto } from "../context/CryptoContext";
import { useFetchCrypto } from "../hooks/useFetchCrypto";
import { useLocalStorage } from "../hooks/useLocalStorage";
import MarketChart from "../components/MarketChart";

const Home = () => {
  const { coins } = useCrypto();
  const { loading, error } = useFetchCrypto();

  const [search, setSearch] = useLocalStorage("searchQuery", "");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!loading && inputRef.current) {
      inputRef.current.focus();
    }
  }, [loading]);

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return <p className="text-center mt-10">Scanning Blockchain...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search coin..."
        className="p-2 border rounded w-full mb-6"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-2 gap-4">
        {filteredCoins.map((coin) => (
          <div key={coin.id} className="p-4 bg-gray-100 rounded shadow">
            <h2 className="font-bold">{coin.name}</h2>
            <p>Price: ${coin.current_price}</p>

            <p
              className={
                coin.price_change_percentage_24h >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {coin.price_change_percentage_24h?.toFixed(2)}%
            </p>
          </div>
        ))}
      </div>

      <MarketChart />
    </div>
  );
};

export default Home;