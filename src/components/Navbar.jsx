import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-5">

      <h1 className="text-2xl font-bold text-violet-600">
        TaskFlow
      </h1>

      <div className="flex gap-8 text-sm font-medium">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-violet-600"
              : "text-gray-500 hover:text-violet-600"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            isActive
              ? "text-violet-600"
              : "text-gray-500 hover:text-violet-600"
          }
        >
          Tasks
        </NavLink>

      </div>
    </nav>
  );
}

export default Navbar;