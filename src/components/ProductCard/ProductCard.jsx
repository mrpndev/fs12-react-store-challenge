import './ProductCard.css'

function ProductCard({ product }) {
  return (
    <article className="col-12 col-md-6 col-lg-4">
      <div className="card product-card h-100 border-0 shadow-sm">
        <div className="product-art" role="img" aria-label={`${product.name} illustration`}>{product.emoji}</div>
        <div className="card-body d-flex flex-column">
          <p className="small text-uppercase text-secondary mb-1">{product.category}</p>
          <h3 className="h5">{product.name}</h3>
          <p className="text-secondary flex-grow-1">{product.description}</p>
          <div className="d-flex align-items-center justify-content-between"><strong>${product.price}</strong><button className="btn btn-dark btn-sm" type="button">View details</button></div>
          {/* TODO: Make this button interactive if you choose the cart stretch goal. */}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
