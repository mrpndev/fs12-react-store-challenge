import Header from '../Header/Header'
import ProductGrid from '../ProductGrid/ProductGrid'
import './App.css'

function App() {
	return (
		<div className="app-shell">
			{/* TODO: Build the page from your components and product data. */}
			<Header />
			<main className="container py-5">
				<h1>TechHub</h1>
				{/* TODO: Pass products into ProductGrid and render the catalog. */}
				<ProductGrid />
			</main>
		</div>
	)
}

export default App
