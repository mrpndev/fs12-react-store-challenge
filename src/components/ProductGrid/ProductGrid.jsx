import ProductCard from '../ProductCard/ProductCard'
import './ProductGrid.css'

function ProductGrid({ products }) {
  return (
    <section aria-labelledby="catalog-heading">
      <div className="d-flex justify-content-between align-items-end mb-3">
        <div><p className="text-uppercase small fw-bold text-success mb-1">Featured catalog</p><h2 id="catalog-heading">Explore products</h2></div>
        <span className="text-secondary">{products.length} items</span>
      </div>
      <div className="row g-4">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {products.length === 0 && <p className="alert alert-light border">No products found. Try another search.</p>}
    </section>
  )
}

export default ProductGrid
