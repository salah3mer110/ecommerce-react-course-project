import { Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

function OrderSuccess() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-gutter py-xl text-center">
      <Card className="flex flex-col items-center p-xl">
        <FiCheckCircle className="mb-md text-6xl text-primary" />
        <h1 className="mb-sm text-display-sm font-bold text-on-surface">Order Successful!</h1>
        <p className="mb-lg text-body-lg text-on-surface-variant">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        
        <div className="flex flex-wrap gap-md justify-center">
          <Link to="/products">
            <Button variant="primary">Continue Shopping</Button>
          </Link>
          {/* Link to /profile once it's built */}
        </div>
      </Card>
    </div>
  );
}

export default OrderSuccess;
