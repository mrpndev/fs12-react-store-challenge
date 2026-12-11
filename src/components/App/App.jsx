import { useState } from 'react'
import Header from '../Header/Header'
import ProductGrid from '../ProductGrid/ProductGrid'
import { products } from '../../data/products'
import './App.css'

function App() {
  // TODO: Decide what piece of state your challenge needs first.
  // A possible example is a selected category or a cart count.
  const [searchTerm, setSearchTerm] = useState('')

  const visibleProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="app-shell">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <main className="container py-5">
        <section className="hero mb-5">
          <p className="eyebrow">TECHHUB MARKETPLACE</p>
          <h1>Tools for curious builders.</h1>
          <p className="lead text-secondary mb-0">Browse the starter catalog and make this storefront your own.</p>
        </section>
        <ProductGrid products={visibleProducts} />
      </main>
    </div>
  )
}

export default App
