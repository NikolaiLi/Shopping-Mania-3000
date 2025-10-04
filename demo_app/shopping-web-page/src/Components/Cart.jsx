import { useCart } from "./CartContext";

function Cart() {
  const { cartItems, removeFromCart, getTotal } = useCart();

  return (
    <div className="cart-container">
  <section className="cart-items">
    {cartItems.length === 0 ? (
      <p>Cart is empty</p>
    ) : (
      cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={`http://localhost:5500${item.imageUrl}`} alt={item.title} />
          <div className="cart-item-details">
            <p>{item.title}</p>
            <p>${item.price} ({item.size})</p>
          </div>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))
    )}
  </section>
  <aside className="cart-summary">
    <h2>Your Cart</h2>
    <h3>Total: ${getTotal()}</h3>
  </aside>
</div>
  );
}

export default Cart;