import { useState } from 'react'
import './App.css'
import Product from './Components/Product'
import Filter from './Components/Filter'
import Cart from './Components/Cart'
import CartButton from './Components/CartButton'
import { products } from './data/products'

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [maxPrice, setMaxPrice] = useState(200000)

 
  const categories = [...new Set(products.map(p => p.category))]


  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory
    const priceMatch = product.price <= maxPrice
    return categoryMatch && priceMatch
  })

 
  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }


  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>SnapMart</h1>
        <CartButton cartItems={cart} onClick={() => setIsCartOpen(true)} />
      </header>

      <div className="app-content">
        <aside className="sidebar">
          <Filter
            categories={categories}
            selectedCategory={selectedCategory}
            maxPrice={maxPrice}
            onCategoryChange={setSelectedCategory}
            onPriceChange={setMaxPrice}
          />
        </aside>

        <main className="main-content">
          <div className="products-grid">
            {filteredProducts.map(product => (
              <Product
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <p className="no-products">No products found matching your filters.</p>
          )}
        </main>
      </div>

      <Cart
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
      />
    </div>
  )
}

export default App
