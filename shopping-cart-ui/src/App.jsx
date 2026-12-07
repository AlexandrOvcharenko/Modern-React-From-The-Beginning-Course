import Header from './components/Header'
import ProductList from './components/ProductList'

const App = () => {
  return (
    <div className='min-h-screen bg-gray-100'>
      <Header />
      <div className='p-6'>
        <h1 className='text-3xl font-bold mb-6'>🛒 Product Catalog</h1>
        <ProductList />
      </div>
    </div>
  )
}

export default App
