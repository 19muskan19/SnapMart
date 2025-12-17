import './CartButton.css'

function CartButton({ cartItems, onClick }) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <button className="cart-button" onClick={onClick}>
      🛒 Cart
      {totalItems > 0 && (
        <span className="cart">{totalItems}</span>
      )}
    </button>
  )
}

export default CartButton
