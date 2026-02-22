import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-12 flex justify-between items-center w-full">

        <div className="max-w-xl">
          <h1 className="text-6xl font-bold leading-tight">
            Bridge the Gap Between{" "}
            <span className="text-green-600">Surplus</span>{" "}
            and{" "}
            <span className="text-blue-500">Need</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Join SaveServe to reduce food waste and improve food security.
          </p>

          <div className="mt-8 space-x-4">
            <Link 
              to="/donate"
              className="bg-green-600 text-white px-6 py-3 rounded-lg"
            >
              Donate Food
            </Link>

            <Link 
              to="/request"
              className="border border-green-600 text-green-600 px-6 py-3 rounded-lg"
            >
              Request Food
            </Link>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e"
          alt="food"
          className="w-[450px] rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}

export default Home;