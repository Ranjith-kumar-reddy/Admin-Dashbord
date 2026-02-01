import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded ${
      isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-blue-800"
    }`;

  return (
    <aside className="w-64 bg-slate-900 text-white p-4">
      <h2 className="text-xl font-bold mb-6">Admin</h2>

      <nav className="space-y-2">
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/menu" className={linkClass}>Menu</NavLink>
        <NavLink to="/orders" className={linkClass}>Orders</NavLink>
        <NavLink to="/analytics" className={linkClass}>Analytics</NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
