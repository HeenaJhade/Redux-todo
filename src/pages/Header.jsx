import { removeUser } from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";


function Header() {
  const dispatch = useDispatch();
  const { user, isLoggedIn } = useSelector((state) => state.auth);

  return (
    <header className="flex justify-between items-center px-6 py-3 bg-gray-800 text-white">
      <h2 className="text-lg font-bold">Redux App</h2>

      <div className="flex gap-4 items-center">
        <nav className="flex gap-6">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/todo" className="hover:text-blue-400">Todo</Link>

      </nav>
        {isLoggedIn ? (
          <>
            <span>👋 {user?.name}</span>
            <button
              onClick={() => dispatch(removeUser())}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : ( 
            <Link to="/register">  
            <button className="bg-blue-500 px-3 py-1 rounded">Register</button>
            </Link> 
        )}
      </div>
    </header>
  );
}

export default Header;
