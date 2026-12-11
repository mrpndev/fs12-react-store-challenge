import './Header.css'

function Header() {
  return (
    <header className="site-header border-bottom bg-white">
      <nav className="container py-3 d-flex flex-wrap gap-3 align-items-center justify-content-between">
        {/* TODO: Add your TechHub branding and navigation. */}
        <span className="brand">TechHub</span>
      </nav>
    </header>
  )
}

export default Header
