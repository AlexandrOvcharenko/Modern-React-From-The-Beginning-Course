import { useState, useEffect, useMemo } from "react";
import CoinCard from "./components/CoinCard";
import LimitSelector from "./components/LimitSelector";
import FilterInput from "./components/FilterInput";
import SortSelector from "./components/SortSelector";

const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("market_cap_desc");

  const visibleCoins = useMemo(() => {
    return coins
      .filter((coin) => {
        return (
          coin.name.toLowerCase().includes(filter.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(filter.toLowerCase())
        );
      })
      .slice()
      .sort((a, b) => {
        switch (sortBy) {
          case "price_desc":
            return b.current_price - a.current_price;
          case "price_asc":
            return a.current_price - b.current_price;
          case "change_desc":
            return (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0);
          case "change_asc":
            return (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0);
          default:
            return 0;
        }
      });
  }, [coins, filter, sortBy]);

  const apiOrder = sortBy.startsWith("market_cap") ? sortBy : "market_cap_desc";

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await fetch(
          `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`,
        );
        if (!res.ok) throw new Error("Failed to fetch data");
        const data = await res.json();
        setCoins(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();
  }, [limit, apiOrder]);

  return (
    <div>
      <h1>Crypto Dashboard</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}

      <div className="top-controls">
        <FilterInput value={filter} onFilterChange={setFilter} />
        <LimitSelector limit={limit} onLimitChange={setLimit} />
        <SortSelector sortBy={sortBy} onSortChange={setSortBy} />
      </div>

      {!loading && !error && (
        <main className="grid">
          {visibleCoins.length > 0 ? (
            visibleCoins.map((coin) => (
              <CoinCard key={coin.id} coin={coin} />
            ))
          ) : (
            <p>No coins found matching your search</p>
          )}
        </main>
      )}
    </div>
  );
};

export default App;
