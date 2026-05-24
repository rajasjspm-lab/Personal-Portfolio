import AdminSidebar from "./AdminSidebar";
import "./AdminLayout.css";

export default function AdminLayout({ children, title }) {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div className="admin-content">
          {title && <h1 className="admin-page-title">{title}</h1>}
          {children}
        </div>
      </main>
    </div>
  );
}
