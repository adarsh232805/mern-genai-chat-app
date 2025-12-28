import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `block px-4 py-2 rounded ${
      pathname === path
        ? "bg-gray-200 font-medium"
        : "hover:bg-gray-100"
    }`;

  return (
    <div className="w-64 bg-white border-r h-full p-4">
      <h2 className="text-sm font-semibold text-gray-500 mb-4">MENU</h2>

      <nav className="space-y-2">
        <Link to="/" className={linkClass("/")}>
          💬 Chat
        </Link>

        <Link to="/admin" className={linkClass("/admin")}>
          📊 Admin Dashboard
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;
