import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FiLogOut, FiMail, FiShield, FiShoppingBag, FiUser } from "react-icons/fi";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { logout, selectUser } from "../../Redux/slices/authSlice";
import { selectCartTotal, selectTotalItems } from "../../Redux/slices/cartSlice";

function initialsFrom(user) {
  const source = user?.name || user?.email || "";
  return source.trim().charAt(0).toUpperCase() || "?";
}

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const totalItems = useSelector(selectTotalItems);
  const cartTotal = useSelector(selectCartTotal);

  const isAdmin = user?.role === "admin";

  const details = [
    { icon: FiUser, label: "Name", value: user?.name || "Not provided" },
    { icon: FiMail, label: "Email", value: user?.email || "Not provided" },
    {
      icon: FiShield,
      label: "Account type",
      value: user?.role || user?.userType || "Customer",
    },
  ];

  function handleLogout() {
    dispatch(logout());
    navigate("/login", { replace: true });
  }

  return (
    <div className="mx-auto max-w-4xl px-gutter py-lg">
      <Card className="p-md lg:p-lg">
        <div className="flex flex-wrap items-center gap-md">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary text-display-lg-mobile text-on-primary">
            {initialsFrom(user)}
          </span>

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-headline-md text-on-surface">
              {user?.name || "Your account"}
            </h1>
            <p className="truncate text-body-md text-on-surface-variant">
              {user?.email || "No email on file"}
            </p>
            {isAdmin && (
              <Badge tone="primary" className="mt-xs">
                admin
              </Badge>
            )}
          </div>

          <Button variant="secondary" className="gap-2" onClick={handleLogout}>
            <FiLogOut />
            Log Out
          </Button>
        </div>
      </Card>

      <Card className="mt-md p-md lg:p-lg">
        <h2 className="text-body-lg font-semibold text-on-surface">
          Account details
        </h2>

        <dl className="mt-md divide-y divide-outline-variant">
          {details.map((detail) => (
            <div
              key={detail.label}
              className="flex items-center gap-md py-sm first:pt-0 last:pb-0"
            >
              <detail.icon className="shrink-0 text-lg text-primary" aria-hidden="true" />
              <dt className="w-32 shrink-0 text-label-sm uppercase tracking-wider text-on-surface-variant">
                {detail.label}
              </dt>
              <dd className="min-w-0 flex-1 truncate text-body-md capitalize text-on-surface">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card className="mt-md p-md lg:p-lg">
        <div className="flex flex-wrap items-center justify-between gap-md">
          <div className="flex items-center gap-md">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-xl text-primary">
              <FiShoppingBag aria-hidden="true" />
            </span>
            <div>
              <p className="text-body-lg font-semibold text-on-surface">
                {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
              </p>
              <p className="text-body-md text-on-surface-variant">
                Current total ${cartTotal.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-sm">
            <Link to="/cart">
              <Button variant="primary">View Cart</Button>
            </Link>
            <Link to="/products">
              <Button variant="secondary">Keep Shopping</Button>
            </Link>
            {isAdmin && (
              <Link to="/admin/dashboard">
                <Button variant="secondary">Admin Dashboard</Button>
              </Link>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Profile;
