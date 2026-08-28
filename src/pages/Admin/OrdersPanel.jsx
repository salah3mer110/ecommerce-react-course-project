import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import {
  fetchOrders,
  updateOrderStatus,
  selectAdminOrders,
  selectAdminOrdersLoading,
  selectAdminOrdersError,
  selectAdminOrdersUpdatingId,
} from "../../Redux/slices/adminSlice";

// Orders are Cart documents (Mvc/models/CartModel.js) with isOrder: true —
// there is no separate Order model, no `total`, and no `user` object, just
// { id, name, email, products: [...], status }. The status values below are
// the exact lowercase enum the backend validates against
// (productcontroller.js updateOrderStatus) — anything else is rejected.
const STATUS_OPTIONS = ["pending", "processing", "shipped", "delivered", "cancelled"];

const STATUS_TONE = {
  pending: "neutral",
  processing: "neutral",
  shipped: "primary",
  delivered: "primary",
  cancelled: "error",
};

function OrdersPanel() {
  const dispatch = useDispatch();
  const orders = useSelector(selectAdminOrders);
  const loading = useSelector(selectAdminOrdersLoading);
  const error = useSelector(selectAdminOrdersError);
  const updatingId = useSelector(selectAdminOrdersUpdatingId);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  function handleStatusChange(order, status) {
    dispatch(updateOrderStatus({ id: order.id, status }));
  }

  return (
    <div className="flex flex-col gap-md">
      <h2 className="text-headline-md font-bold text-on-surface">Orders</h2>

      {error && <p className="text-label-sm text-error">{error}</p>}

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-left text-body-md">
          <thead className="bg-surface-container-low text-label-sm uppercase text-on-surface-variant">
            <tr>
              <th className="px-md py-3">Order ID</th>
              <th className="px-md py-3">Customer</th>
              <th className="px-md py-3">Items</th>
              <th className="px-md py-3">Status</th>
              <th className="px-md py-3 text-right">Update Status</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="px-md py-lg text-center text-on-surface-variant">
                  Loading orders...
                </td>
              </tr>
            )}
            {!loading && orders.length === 0 && (
              <tr>
                <td colSpan={5} className="px-md py-lg text-center text-on-surface-variant">
                  No orders yet.
                </td>
              </tr>
            )}
            {!loading &&
              orders.map((order) => {
                const status = String(order.status ?? "pending");
                const itemCount = Array.isArray(order.products) ? order.products.length : 0;
                return (
                  <tr key={order.id} className="border-t border-outline-variant">
                    <td className="px-md py-3">{order.id}</td>
                    <td className="px-md py-3">{order.name ?? order.email ?? "—"}</td>
                    <td className="px-md py-3">{itemCount}</td>
                    <td className="px-md py-3">
                      <Badge tone={STATUS_TONE[status] ?? "neutral"}>{status}</Badge>
                    </td>
                    <td className="px-md py-3">
                      <select
                        className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-sm py-2 text-body-md capitalize"
                        value={status}
                        disabled={updatingId === order.id}
                        onChange={(event) => handleStatusChange(order, event.target.value)}
                      >
                        {STATUS_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export default OrdersPanel;
