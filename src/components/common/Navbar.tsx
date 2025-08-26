import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="text-xl font-bold">React Boilerplate</div>
        <div className="flex space-x-6">
          <Link
            to="/users"
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive("/users")
                ? "bg-gray-900 text-white"
                : "text-gray-300 hover:bg-gray-700 hover:text-white"
            }`}
          >
            Users
          </Link>
          <Link
            to="/todos"
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive("/todos")
                ? "bg-gray-900 text-white"
                : "text-gray-300 hover:bg-gray-700 hover:text-white"
            }`}
          >
            Todos
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
