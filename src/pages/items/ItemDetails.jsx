import { useEffect, useState } from "react"
import { useParams, Link } from "react-router"
import { getItemById } from "../../services/itemService"
import { useAuth } from "../../context/AuthContext"

function ItemDetails() {
  const { itemId } = useParams()
  const { user } = useAuth()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchItem() {
      try {
        const data = await getItemById(itemId)
        setItem(data)
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load item"
        )
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [itemId])

  if (loading) return <p>Loading item...</p>

  if (error) return <p>{error}</p>

  if (!item) return <p>Item not found.</p>

  const isOwner =
    user && (item.user?._id || item.user) === user._id

  const canClaim =
    item.type === "Found" &&
    item.status === "Open" &&
    user &&
    !isOwner

  return (
    <main>
      <h1>{item.title}</h1>

      {item.imageUrl && (
        <img
          src={item.imageUrl}
          alt={item.title}
          width="300"
        />
      )}

      <p>{item.description}</p>

      <p>Category: {item.category}</p>
      <p>Location: {item.location}</p>
      <p>Date: {new Date(item.date).toLocaleDateString()}</p>
      <p>Type: {item.type}</p>
      <p>Status: {item.status}</p>

      <p>
        Reported by: {item.user?.username || "Unknown"}
      </p>

      {canClaim && (
        <Link to={`/items/${item._id}/claim`}>
          Submit a Claim
        </Link>
      )}

      {!user && item.type === "Found" && item.status === "Open" && (
        <p>
          <Link to="/sign-in">Sign in</Link> to submit a claim.
        </p>
      )}

      <Link to="/items">Back to Items</Link>
    </main>
  )
}

export default ItemDetails
