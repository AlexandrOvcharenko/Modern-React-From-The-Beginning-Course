import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Spinner from '../components/Spinner'
import CoinChart from '../components/CoinChart'

const COIN_URL = import.meta.env.VITE_COIN_API_URL

const CoinDetailsPage = () => {
  const { id } = useParams()
  const [coin, setCoin] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCoin = async () => {
      try {
        const res = await fetch(`${COIN_URL}/${id}`)
        if (!res.ok) throw new Error('Failed to fetch data')
        const data = await res.json()
        console.log(data)
        setCoin(data)
      } catch (err) {
        console.log(err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCoin()
  }, [id])

  return (
    <div className='coin-details-container'>
      <Link to='/'>← Back To Home</Link>

      <h1 className='coin-details-title'>
        {coin ? `${coin.name} (${coin.symbol})` : 'Coin Details'}
      </h1>

      {loading && <Spinner />}
      {error && <div className='error'>❌ {error}</div>}

      {!loading && !error && coin && (
        <>
          <img
            src={coin.image.large}
            alt={coin.name}
            className='coin-details-image'
          />
          <div className='coin-details-info'>
            <h4>
              Market Cap: ${coin.market_data.market_cap.usd.toLocaleString()}
            </h4>
            <h4>24h High: ${coin.market_data.high_24h.usd.toLocaleString()}</h4>
            <h4>24h Low: ${coin.market_data.low_24h.usd.toLocaleString()}</h4>
            <h4>
              24h Price Change: ${coin.market_data.price_change_24h.toFixed(2)} (
              {coin.market_data.price_change_percentage_24h.toFixed(2)}%)
            </h4>
          </div>
          <div className='coin-details-links'>
            {coin.links.homepage[0] && (
              <p>
                🌐{' '}
                <a
                  href={coin.links.homepage[0]}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Website
                </a>
              </p>
            )}
            {coin.links.blockchain_site[0] && (
              <p>
                🔗{' '}
                <a
                  href={coin.links.blockchain_site[0]}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Blockchain Explorer
                </a>
              </p>
            )}
          </div>
          {coin.categories.length > 0 && (
            <p>Categories: {coin.categories.join(', ')}</p>
          )}
          <CoinChart coinId={coin.id} />
        </>
      )}
      {!loading && !error && !coin && <p>No coin found</p>}
    </div>
  )
}

export default CoinDetailsPage
