import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-100 gap-6">
      
      <div className="text-2xl font-semibold text-gray-800 bg-white px-8 py-6 rounded-lg shadow-md">
        Welcome Todos 👋
      </div>

      <Link to="/todo">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Go to Todo
        </button>
      </Link>

    </div>
  );
}

export default Home;
