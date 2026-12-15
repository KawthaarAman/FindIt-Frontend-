import { useEffect, useState } from "react"
import { Link } from "react-router"
import { useAuth } from "../context/AuthContext"
import { getAllItems } from "../services/itemService"
import { getAllClaims } from "../services/claimService"

const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL

function Dashboard() {
  const { user, loading: authLoading } = useAuth()

  const [items, setItems] = useState([])
  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [itemsData, claimsData] = await Promise.all([
          getAllItems(),
          getAllClaims()
        ])

        const userId = String(user?._id || user?.id)

        const myItems = itemsData.filter((item) => {
          const ownerId = item.user?._id || item.user
          return String(ownerId) === userId
        })

        const myClaims = claimsData.filter((claim) => {
          const requesterId = claim.requester?._id || claim.requester
          return String(requesterId) === userId
        })

        setItems(myItems)
        setClaims(myClaims)
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load dashboard"
        )
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchDashboardData()
    }
  }, [user])

  if (authLoading || loading) {
    return <p>Loading dashboard...</p>
  }

  if (!user) {
    return <p>Please sign in to view your dashboard.</p>
  }

  const lostItems = items.filter((item) => item.type === "Lost")
  const foundItems = items.filter((item) => item.type === "Found")
  const pendingClaims = claims.filter(
    (claim) => claim.status === "Pending"
  )

  const recentItems = [...items]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)

  return (
    <main className="dashboard">
      <section className="dashboard-hero">
        <div>
          <p className="dashboard-label">YOUR FINDIT SPACE</p>
          <h1>Welcome back, {user.username}!</h1>
          <p>
            Keep track of your reported items and stay connected
            with your claims.
          </p>
        </div>

        <div className="dashboard-hero-icon">⌕</div>
      </section>

      {error && <p className="error">{error}</p>}

      <section className="dashboard-stats">
        <div className="stat-card stat-lavender">
          <span className="stat-icon">📦</span>
          <h2>{items.length}</h2>
          <p>My Reported Items</p>
        </div>

        <div className="stat-card stat-beige">
          <span className="stat-icon">🔎</span>
          <h2>{lostItems.length}</h2>
          <p>Lost Items</p>
        </div>

        <div className="stat-card stat-green">
          <span className="stat-icon">🤍</span>
          <h2>{foundItems.length}</h2>
          <p>Found Items</p>
        </div>

        <div className="stat-card stat-rose">
          <span className="stat-icon">📋</span>
          <h2>{pendingClaims.length}</h2>
          <p>Pending Claims</p>
        </div>
      </section>

      <section className="dashboard-actions">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-label">GET STARTED</p>
            <h2>Quick Actions</h2>
          </div>
        </div>

        <div className="action-grid">
          <Link to="/items/new" className="action-card">
            <span>＋</span>
            <div>
              <h3>Report an Item</h3>
              <p>Report something you lost or found.</p>
            </div>
            <span className="action-arrow">→</span>
          </Link>

          <Link to="/items" className="action-card">
            <span>⌕</span>
            <div>
              <h3>Browse Items</h3>
              <p>Explore lost and found reports.</p>
            </div>
            <span className="action-arrow">→</span>
          </Link>

          <Link to="/my-items" className="action-card">
            <span>▤</span>
            <div>
              <h3>My Items</h3>
              <p>Manage your reported items.</p>
            </div>
            <span className="action-arrow">→</span>
          </Link>

          <Link to="/my-claims" className="action-card">
            <span>♡</span>
            <div>
              <h3>My Claims</h3>
              <p>Follow up on your submitted claims.</p>
            </div>
            <span className="action-arrow">→</span>
          </Link>
        </div>
      </section>

      <section className="dashboard-recent">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-label">YOUR ACTIVITY</p>
            <h2>Recently Reported Items</h2>
          </div>

          <Link to="/my-items">View All →</Link>
        </div>

        {recentItems.length === 0 ? (
          <div className="dashboard-empty">
            <p>You haven't reported any items yet.</p>
            <Link to="/items/new">Report your first item</Link>
          </div>
        ) : (
          <div className="recent-items-grid">
            {recentItems.map((item) => {
              const imageSrc = item.imageUrl
                ? item.imageUrl.startsWith("http")
                  ? item.imageUrl
                  : `${BACKEND_URL}${item.imageUrl}`
                : ""

              return (
                <article className="recent-item-card" key={item._id}>
                  {imageSrc ? (
                    <img src={imageSrc} alt={item.title} />
                  ) : (
                    <div className="recent-item-placeholder">⌕</div>
                  )}

                  <div className="recent-item-info">
                    <span className="recent-item-type">{item.type}</span>
                    <h3>{item.title}</h3>
                    <p>{item.location}</p>
                    <Link to={`/items/${item._id}`}>
                      View Details →
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}

export default Dashboard
