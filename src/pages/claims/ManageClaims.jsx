import { useEffect, useState } from "react"
import { getAllClaims, updateClaim } from "../../services/claimService"

function ManageClaims() {
  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    async function fetchClaims() {
      try {
        const data = await getAllClaims()
        setClaims(data)
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load claims"
        )
      } finally {
        setLoading(false)
      }
    }

    fetchClaims()
  }, [])

  async function handleClaimStatus(claimId, status) {
    try {
      setUpdatingId(claimId)
      setError("")

      const updatedClaim = await updateClaim(claimId, { status })

      setClaims((currentClaims) =>
        currentClaims.map((claim) =>
          claim._id === claimId
            ? { ...claim, ...updatedClaim }
            : claim
        )
      )
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update claim"
      )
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
                    disabled={updatingId === claim._id}
                  >
                    {updatingId === claim._id ? "Updating..." : "Accept"}
                  </button>

                  <button
                    onClick={() =>
                      handleClaimStatus(claim._id, "Rejected")
                    }
                    disabled={updatingId === claim._id}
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
