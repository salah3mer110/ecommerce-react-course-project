import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { FiTrash2, FiMinus, FiPlus } from "react-icons/fi";
import {
  selectCartItems,
  selectCartTotal,
  selectCartLoading,
  updateQuantity,
  removeFromCart,
} from "../../Redux/slices/cartSlice";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const loading = useSelector(selectCartLoading);

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      dispatch(removeFromCart(productId));
      return;
    }
    dispatch(updateQuantity({ productId, quantity: newQuantity }));
  };

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
  };

  if (loading && items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-gutter py-xl text-center">
        <p className="text-body-lg text-on-surface-variant">Loading cart...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-gutter py-xl">
        <Card className="flex flex-col items-center justify-center p-xl text-center">
          <h2 className="mb-md text-headline-md font-bold text-on-surface">Your Cart is Empty</h2>
          <p className="mb-lg text-body-md text-on-surface-variant">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/products">
            <Button variant="primary">Start Shopping</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const tax = total * 0.1;
  const finalTotal = total + tax;

  return (
    <div className="mx-auto max-w-7xl px-gutter py-xl">
      <h1 className="mb-lg text-headline-lg font-bold text-on-surface">Shopping Cart</h1>

      <div className="grid gap-lg lg:grid-cols-[1fr_320px]">
        {/* Cart Items List */}
        <div className="flex flex-col gap-md">
          {items.map((item) => (
            <Card key={item.id} className="flex flex-col gap-md p-md sm:flex-row sm:items-center">
              <img
                src={item.image}
                alt={item.title}
                className="h-24 w-24 rounded-lg object-contain bg-surface-container-low"
              />
              
              <div className="flex-1">
                <Link to={`/products/${item.id}`} className="hover:underline">
                  <h3 className="text-body-lg font-bold text-on-surface line-clamp-2">{item.title}</h3>
                </Link>
                <p className="mt-1 text-body-md font-semibold text-primary">
                  ${Number(item.price).toFixed(2)}
                </p>
              </div>

              <div className="flex items-center gap-sm">
                <div className="flex items-center rounded-lg border border-outline-variant bg-surface-container-lowest">
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    className="p-2 text-on-surface-variant hover:text-on-surface"
                    aria-label="Decrease quantity"
                  >
                    <FiMinus />
                  </button>
                  <span className="w-8 text-center text-body-md font-semibold text-on-surface">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    className="p-2 text-on-surface-variant hover:text-on-surface"
                    aria-label="Increase quantity"
                  >
                    <FiPlus />
                  </button>
                </div>
                
                <button
                  onClick={() => handleRemove(item.id)}
                  className="rounded-lg p-2 text-error transition-colors hover:bg-error-container hover:text-on-error-container"
                  aria-label="Remove item"
                >
                  <FiTrash2 />
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="sticky top-24 h-fit">
          <Card className="p-lg">
            <h2 className="mb-md text-headline-sm font-bold text-on-surface">Order Summary</h2>
            
            <div className="flex flex-col gap-sm border-b border-outline-variant pb-md">
              <div className="flex justify-between text-body-md text-on-surface">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-body-md text-on-surface">
                <span>Estimated Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="my-md flex justify-between text-title-md font-bold text-on-surface">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
            
            <Link to="/checkout" className="block w-full">
              <Button variant="primary" className="w-full justify-center">
                Proceed to Checkout
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Cart;
