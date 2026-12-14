import { Link, useNavigate } from "react-router"
import { useAuth } from "../context/AuthContext"

function Navbar() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/")
  }

  return (
    <nav>
      <Link to="/">FindIt</Link>

      <Link to="/">Home</Link>

      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/items">Browse Items</Link>
          <Link to="/items/new">Report Item</Link>
          <Link to="/my-items">My Items</Link>
          <Link to="/my-claims">My Claims</Link>
          <Link to="/manage-claims">Manage Claims</Link>

          <button onClick={handleLogout}>
            Sign Out
          </button>
        </>
      ) : (
        <>
          <Link to="/sign-up">Sign Up</Link>
          <Link to="/sign-in">Sign In</Link>
        </>
      )}
    </nav>
  )
}

export default Navbar
