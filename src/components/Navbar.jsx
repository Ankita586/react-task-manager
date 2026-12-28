import { NavLink } from "react-router-dom";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        <h1 className="text-xl font-bold text-slate-800">
          TaskFlow
        </h1>

        <div className="flex gap-2">
          <NavLink
            to="/"
            end
            className={navLinkClass}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/tasks"
            className={navLinkClass}
          >
            My Tasks
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;