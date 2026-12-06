import { useMemo } from 'react'
import CoinCard from '../components/CoinCard'
import LimitSelector from '../components/LimitSelector'
import FilterInput from '../components/FilterInput'
import SortSelector from '../components/SortSelector'

const HomePage = ({
  coins,
  filter,
  setFilter,
  limit,
  setLimit,
  sortBy,
  setSortBy,
  loading,
  error,
}) => {
  const visibleCoins = useMemo(() => {
    return coins
      .filter((coin) => {
        return (
          coin.name.toLowerCase().includes(filter.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(filter.toLowerCase())
        )
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'price_desc':
            return b.current_price - a.current_price
          case 'price_asc':
            return a.current_price - b.current_price
          case 'change_desc':
            return (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)
          case 'change_asc':
            return (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0)
          default:
            return 0
        }
      })
  }, [coins, filter, sortBy])

  return (
    <div>
      <h1>Crypto Dashboard</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}

      <div className='top-controls'>
        <FilterInput value={filter} onFilterChange={setFilter} />
        <LimitSelector limit={limit} onLimitChange={setLimit} />
        <SortSelector sortBy={sortBy} onSortChange={setSortBy} />
      </div>

      {!loading && !error && (
        <main className='grid'>
          {visibleCoins.length > 0 ? (
            visibleCoins.map((coin) => <CoinCard key={coin.id} coin={coin} />)
          ) : (
            <p>No coins found matching your search</p>
          )}
        </main>
      )}
    </div>
  )
}

export default HomePage
