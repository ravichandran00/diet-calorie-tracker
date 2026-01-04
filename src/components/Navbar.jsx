import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass =
    "px-3 py-2 rounded hover:bg-green-700 transition";

  return (
    <nav className="bg-green-600 text-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        
        <h1 className="text-lg font-bold">
          Diet Tracker
        </h1>

        <div className="flex gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-green-800`
                : linkClass
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/add-meal"
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-green-800`
                : linkClass
            }
          >
            Add Meal
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-green-800`
                : linkClass
            }
          >
            History
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
