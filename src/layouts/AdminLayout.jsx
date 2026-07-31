import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-outline-variant px-gutter py-sm">
        <span className="text-headline-md font-bold text-primary">
          Admin
        </span>
      </header>
      <main className="p-gutter">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
