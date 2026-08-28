import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { selectCartItems, selectCartTotal, fetchCart } from "../../Redux/slices/cartSlice";
import { selectToken } from "../../Redux/slices/authSlice";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api/v1";

function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const token = useSelector(selectToken);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  });

  const [formErrors, setFormErrors] = useState({});

  const tax = total * 0.1;
  const finalTotal = total + tax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear the error for this field when the user starts typing
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const errors = {};
    
    // Shipping Validation
    if (formData.fullName.trim().length < 3) {
      errors.fullName = "Enter a valid name";
    }
    if (formData.address.trim().length < 5) {
      errors.address = "Enter a valid address";
    }
    if (!formData.city.trim()) {
      errors.city = "City is required";
    }
    if (!/^\d{5,6}$/.test(formData.zipCode)) {
      errors.zipCode = "Zip code must be 5-6 digits";
    }

    // Payment Validation
    if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ""))) {
      errors.cardNumber = "Card number must be 16 digits";
    }

    // Expiry Date Validation
    const expiryRegex = /^(0[1-9]|1[0-2])\/(\d{2})$/;
    const expiryMatch = formData.expiryDate.match(expiryRegex);
    
    if (!expiryMatch) {
      errors.expiryDate = "Expiry date must be in MM/YY format";
    } else {
      const month = parseInt(expiryMatch[1], 10);
      const year = parseInt(expiryMatch[2], 10);
      
      const now = new Date();
      const currentYear = now.getFullYear() % 100; // Gets '26' from 2026
      const currentMonth = now.getMonth() + 1; // 1-12
      
      if (year < currentYear) {
        errors.expiryDate = "Card has expired (year is in the past)";
      } else if (year > currentYear + 10) {
        errors.expiryDate = "Expiry year is too far in the future";
      } else if (year === currentYear && month < currentMonth) {
        errors.expiryDate = "Card has expired (month is in the past)";
      }
    }
    if (!/^\d{3}$/.test(formData.cvv)) {
      errors.cvv = "CVV must be exactly 3 digits";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Backend expects an array of products with `id` and `total` for quantity
      const orderPayload = cartItems.map((item) => ({
        id: item.id,
        total: item.quantity,
      }));

      const res = await fetch(`${API_URL}/products/order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.data?.data ?? data?.message ?? "Failed to place order");
      }

      // Fetch cart to sync the empty state from backend
      await dispatch(fetchCart());
      
      // Redirect to success page
      navigate("/order-success");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-gutter py-xl text-center">
        <h2 className="mb-md text-headline-md font-bold text-on-surface">Your cart is empty</h2>
        <p className="mb-lg text-body-md text-on-surface-variant">Add some products to your cart before checking out.</p>
        <Button onClick={() => navigate("/products")} variant="primary">Browse Products</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-gutter py-xl">
      <div className="mb-lg">
        <Link to="/cart" className="mb-md inline-flex items-center gap-2 text-body-md font-semibold text-primary hover:underline">
          <FiArrowLeft />
          Back to cart
        </Link>
        <h1 className="text-headline-lg font-bold text-on-surface">Checkout</h1>
      </div>
      
      <div className="grid gap-lg lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-lg">
          
          {error && (
            <div className="rounded-lg bg-error-container p-md text-on-error-container">
              {error}
            </div>
          )}

          <Card className="p-md sm:p-lg">
            <h2 className="mb-md text-title-lg font-semibold text-on-surface">Shipping Information</h2>
            <div className="grid gap-md sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                />
                {formErrors.fullName && <p className="mt-1 text-label-sm text-error">{formErrors.fullName}</p>}
              </div>
              <div className="sm:col-span-2">
                <Input
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
                {formErrors.address && <p className="mt-1 text-label-sm text-error">{formErrors.address}</p>}
              </div>
              <div>
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
                {formErrors.city && <p className="mt-1 text-label-sm text-error">{formErrors.city}</p>}
              </div>
              <div>
                <Input
                  label="Zip Code"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                />
                {formErrors.zipCode && <p className="mt-1 text-label-sm text-error">{formErrors.zipCode}</p>}
              </div>
            </div>
          </Card>

          <Card className="p-md sm:p-lg">
            <h2 className="mb-md text-title-lg font-semibold text-on-surface">Payment Details</h2>
            <div className="grid gap-md sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input
                  label="Card Number"
                  name="cardNumber"
                  placeholder="0000 0000 0000 0000"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  maxLength="19"
                />
                {formErrors.cardNumber && <p className="mt-1 text-label-sm text-error">{formErrors.cardNumber}</p>}
              </div>
              <div>
                <Input
                  label="Expiry Date"
                  name="expiryDate"
                  placeholder="MM/YY"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  maxLength="5"
                />
                {formErrors.expiryDate && <p className="mt-1 text-label-sm text-error">{formErrors.expiryDate}</p>}
              </div>
              <div>
                <Input
                  label="CVV"
                  name="cvv"
                  placeholder="123"
                  value={formData.cvv}
                  onChange={handleChange}
                  maxLength="3"
                />
                {formErrors.cvv && <p className="mt-1 text-label-sm text-error">{formErrors.cvv}</p>}
              </div>
            </div>
          </Card>
        </form>

        <div className="sticky top-24 h-fit">
          <Card className="p-md sm:p-lg">
            <h2 className="mb-md text-title-lg font-semibold text-on-surface">Order Summary</h2>
            
            <div className="mb-md flex flex-col gap-sm max-h-64 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-body-sm text-on-surface-variant">
                  <span className="line-clamp-1 flex-1 pr-2">{item.quantity}x {item.title}</span>
                  <span className="font-medium text-on-surface">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-sm border-t border-outline-variant pt-md text-body-md text-on-surface">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="my-md flex justify-between text-title-lg font-bold text-on-surface border-t border-outline-variant pt-md">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
            
            <Button 
              type="button"
              variant="primary" 
              className="w-full justify-center py-3"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Processing..." : "Place Order"}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
