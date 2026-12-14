import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getAllClaims } from "../../services/claimService"
import { useAuth } from "../../context/AuthContext"

function MyClaims() {
  const { user } = useAuth()

  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchMyClaims() {
      try {
        const data = await getAllClaims()
        const currentUserId = user?._id || user?.id

        const myClaims = data.filter((claim) => {
          const requesterId = claim.requester?._id || claim.requester

          return String(requesterId) === String(currentUserId)
        })

        setClaims(myClaims)
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load your claims"
        )
      } finally {
        setLoading(false)
      }
    }

    if (user) fetchMyClaims()
  }, [user])

  if (loading) return <p>Loading your claims...</p>

  return (
    <main>
      <h1>My Claims</h1>
      <p>Track the status of your submitted claims.</p>

      {error && <p>{error}</p>}

      {claims.length === 0 ? (
        <section>
          <h2>No claims yet</h2>
          <p>You haven't submitted any claims.</p>
          <Link to="/items">Browse Found Items</Link>
        </section>
      ) : (
        <section>
          {claims.map((claim) => (
            <article key={claim._id}>
              <h2>{claim.item?.title || "Item"}</h2>

              <p>Message: {claim.message}</p>
              <p>Status: {claim.status}</p>

              {claim.item?._id && (
                <Link to={`/items/${claim.item._id}`}>
                  View Item
                </Link>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default MyClaims
