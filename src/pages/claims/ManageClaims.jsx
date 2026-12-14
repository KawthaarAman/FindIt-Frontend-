import { useEffect, useState } from "react"
import { getAllClaims, updateClaim } from "../../services/claimService"
import { useAuth } from "../../context/AuthContext"

function ManageClaims() {
  const { user } = useAuth()

  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [updatingId, setUpdatingId] = useState(null)

  async function fetchClaims() {
    try {
      setError("")

      const data = await getAllClaims()
      const currentUserId = user?._id || user?.id

      const myItemClaims = data.filter((claim) => {
        const itemOwnerId = claim.item?.user?._id || claim.item?.user

        return String(itemOwnerId) === String(currentUserId)
      })

      setClaims(myItemClaims)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load claims")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) fetchClaims()
  }, [user])

  async function handleClaimStatus(claimId, status) {
    try {
      setUpdatingId(claimId)
      setError("")

      await updateClaim(claimId, { status })

      // Reload claims because accepting one claim
      // automatically rejects other pending claims for the same item
      await fetchClaims()
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update claim")
    } finally {
      setUpdatingId(null)
    }
  }

  if (loading) return <p>Loading claims...</p>

  return (
    <main>
      <h1>Manage Claims</h1>
      <p>Review requests submitted for your found items.</p>

      {error && <p>{error}</p>}

      {claims.length === 0 ? (
        <section>
          <h2>No claims found</h2>
          <p>There are no claims to manage right now.</p>
        </section>
      ) : (
        <section>
          {claims.map((claim) => (
            <article key={claim._id}>
              <h2>{claim.item?.title || "Item"}</h2>

              <p>
                Requested by: {claim.requester?.username || "Unknown user"}
              </p>

              <p>Message: {claim.message}</p>
              <p>Status: {claim.status}</p>

              {claim.status === "Pending" && (
                <div>
                  <button
                    onClick={() =>
                      handleClaimStatus(claim._id, "Accepted")
                    }
                    disabled={updatingId !== null}
                  >
                    {updatingId === claim._id ? "Updating..." : "Accept"}
                  </button>

                  <button
                    onClick={() =>
                      handleClaimStatus(claim._id, "Rejected")
                    }
                    disabled={updatingId !== null}
                  >
                    {updatingId === claim._id ? "Updating..." : "Reject"}
                  </button>
                </div>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default ManageClaims
