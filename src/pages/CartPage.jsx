import { useCart } from "../context/CartContext";

function CartPage() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useCart();

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h2>Cart Page</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />

              <div>
                <h4>{item.title}</h4>
                <p>₹ {item.price}</p>
                <p>
                  Subtotal: ₹ {item.price * item.quantity}
                </p>

                <div className="qty-controls">
                  <button onClick={() => decreaseQty(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQty(item.id)}>
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="summary">
            <h3>Order Summary</h3>
            <p>Total Items: {cartItems.length}</p>
            <p>Total Price: ₹ {subtotal.toFixed(2)}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;