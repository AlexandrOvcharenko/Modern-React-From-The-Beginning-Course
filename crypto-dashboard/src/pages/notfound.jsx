import { Link } from 'react-router'

const NotFoundPage = () => {
  return (
    <div className='about'>
      <h1>404</h1>
      <p>Page not found.</p>
      <p>
        <Link to='/'>Go back home</Link>
      </p>
    </div>
  )
}

export default NotFoundPage
