import { Link } from "react-router-dom";

function Navbar() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <nav className="bg-white shadow-sm px-12 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-green-600">SaveServe</h1>

      <div className="space-x-6">
        <Link to="/">Home</Link>
        <Link to="/donate">Donate</Link>
        <Link to="/request">Request</Link>

        {isLoggedIn && <Link to="/dashboard">Dashboard</Link>}

        {!isLoggedIn ? (
          <Link to="/login">Login</Link>
        ) : (
          <button
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              window.location.href = "/";
            }}
            className="text-red-500"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;