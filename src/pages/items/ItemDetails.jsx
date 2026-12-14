import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router"
import { getItemById, deleteItem } from "../../services/itemService"
import { useAuth } from "../../context/AuthContext"

function ItemDetails() {
  const { itemId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchItem() {
      try {
        const data = await getItemById(itemId)
        setItem(data)
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load item")
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [itemId])

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this item?"
    )

    if (!confirmed) return

    try {
      await deleteItem(itemId)
      navigate("/my-items")
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete item")
    }
  }

  if (loading) return <p>Loading item...</p>
  if (error) return <p>{error}</p>
  if (!item) return <p>Item not found.</p>

  const ownerId = item.user?._id || item.user
  const currentUserId = user?._id || user?.id

  const isOwner =
    user && String(ownerId) === String(currentUserId)

  const canClaim =
    item.type === "Found" &&
    item.status === "Open" &&
    user &&
    !isOwner

  return (
    <main>
      <Link to="/items">Back to Items</Link>

      <h1>{item.title}</h1>

      {item.imageUrl ? (
        <img
          src={item.imageUrl}
          alt={item.title}
          width="400"
        />
      ) : (
        <p>No image available</p>
      )}

      <h2>Description</h2>
      <p>{item.description}</p>

      <h2>Item Information</h2>
      <p>Category: {item.category}</p>
      <p>Location: {item.location}</p>
      <p>Date Reported: {new Date(item.date).toLocaleDateString()}</p>
      <p>Type: {item.type}</p>
      <p>Status: {item.status}</p>

      <h2>Reported By</h2>
      <p>{item.user?.username || "Unknown user"}</p>

      {isOwner && (
        <>
          <button
            type="button"
            onClick={() => navigate(`/items/${item._id}/edit`)}
          >
            Edit Item
          </button>

          <button
            type="button"
            onClick={handleDelete}
          >
            Delete Item
          </button>
        </>
      )}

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
    </main>
  )
}

export default ItemDetails
