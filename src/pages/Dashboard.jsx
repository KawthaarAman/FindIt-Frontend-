import { useAuth } from "../context/AuthContext"

function Dashboard() {
  const { user, loading } = useAuth()

  if (loading) {
    return <p>Loading dashboard...</p>
  }

  if (!user) {
    return <p>Please sign in to view your dashboard.</p>
  }

  return (
    <main>
      <h1>Welcome, {user.username}!</h1>

      <p>Welcome to FindIt.</p>
      <p>Manage your lost and found items from here.</p>
    </main>
  )
}

export default Dashboard
