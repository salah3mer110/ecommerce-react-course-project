import { useState } from "react";
import { useSelector } from "react-redux";
import Card from "../../components/common/Card";
import ProductsPanel from "./ProductsPanel";
import OrdersPanel from "./OrdersPanel";
import { selectAdminProducts, selectAdminOrders } from "../../Redux/slices/adminSlice";

const TABS = [
  { id: "products", label: "Products" },
  { id: "orders", label: "Orders" },
];

function Dashboard() {
  const [activeTab, setActiveTab] = useState("products");
  const products = useSelector(selectAdminProducts);
  const orders = useSelector(selectAdminOrders);

  const pendingOrders = orders.filter(
    (order) => String(order.status ?? "pending").toLowerCase() === "pending",
  ).length;

  return (
    <div className="flex flex-col gap-lg">
      <div className="grid grid-cols-1 gap-md sm:grid-cols-3">
        <Card className="p-md">
          <p className="text-label-sm uppercase text-on-surface-variant">
            Total Products
          </p>
          <p className="text-headline-md font-bold text-on-surface">
            {products.length}
          </p>
        </Card>
        <Card className="p-md">
          <p className="text-label-sm uppercase text-on-surface-variant">
            Total Orders
          </p>
          <p className="text-headline-md font-bold text-on-surface">
            {orders.length}
          </p>
        </Card>
        <Card className="p-md">
          <p className="text-label-sm uppercase text-on-surface-variant">
            Pending Orders
          </p>
          <p className="text-headline-md font-bold text-on-surface">
            {pendingOrders}
          </p>
        </Card>
      </div>

      <div className="flex gap-sm border-b border-outline-variant">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-md py-3 text-body-md font-semibold transition-colors ${
              activeTab === tab.id
                ? "border-b-2 border-primary text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "products" ? <ProductsPanel /> : <OrdersPanel />}
    </div>
  );
}

export default Dashboard;
