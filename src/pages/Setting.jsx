import { useCrypto } from "../context/CryptoContext";

const Settings = () => {
  const { currency, setCurrency } = useCrypto();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        Currency Settings
      </h2>

      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="p-2 border rounded"
      >
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="php">PHP</option>
      </select>
    </div>
  );
};

export default Settings;