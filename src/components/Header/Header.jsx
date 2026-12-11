import './Header.css'

function Header({ searchTerm, onSearchChange }) {
  return (
    <header className="site-header border-bottom bg-white">
      <nav className="container py-3 d-flex flex-wrap gap-3 align-items-center justify-content-between">
        <a className="brand text-decoration-none" href="/">Tech<span>Hub</span></a>
        <label className="search-wrap">
          <span className="visually-hidden">Search products</span>
          <input className="form-control" type="search" placeholder="Search products" value={searchTerm} onChange={(event) => onSearchChange(event.target.value)} />
        </label>
        {/* TODO: Add a cart button or another navigation item as a stretch goal. */}
      </nav>
    </header>
  )
}

export default Header
