import { useState, useEffect } from 'react';
import CoinCard from './components/CoinCard';

const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setCoins(data);
      } catch (error) {
        setError(error);
      }
      finally {
        setLoading(false);
      }
    }
    fetchCoins();
  }, []);

  return (
    <div>
      <h1>Crypto Dashboard</h1>
      { loading && <p>Loading...</p> }
      { error && <p>Error: {error.message}</p> }
      { !loading && !error && (
        <main className='grid'>
          {coins.map((coin) => (
            <CoinCard key={coin.id} coin={coin} />
          ))}
        </main>
      )}
    </div>
  )
}

export default App