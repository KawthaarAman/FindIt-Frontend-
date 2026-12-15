import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router"
import { getItemById, deleteItem } from "../../services/itemService"
import { useAuth } from "../../context/AuthContext"

const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL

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

  const imageSrc = item.imageUrl
    ? item.imageUrl.startsWith("http")
      ? item.imageUrl
      : `${BACKEND_URL}${item.imageUrl}`
    : ""

  return (
    <main className="item-details-page">
      <Link to="/items" className="back-link">
        ← Back to Items
      </Link>

      <div className="item-details-card">
        <h1>{item.title}</h1>

        <div className="item-details-image">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={item.title}
            />
          ) : (
            <p>No image available</p>
          )}
        </div>

        <section className="details-box">
          <h2>Description</h2>
          <p>{item.description}</p>
        </section>

        <section className="details-box">
          <h2>Item Information</h2>

          <div className="information-grid">
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Location:</strong> {item.location}</p>
            <p>
              <strong>Date Reported:</strong>{" "}
              {new Date(item.date).toLocaleDateString()}
            </p>
            <p><strong>Type:</strong> {item.type}</p>
            <p><strong>Status:</strong> {item.status}</p>
          </div>
        </section>

        <section className="details-box">
          <h2>Reported By</h2>
          <p>{item.user?.username || "Unknown user"}</p>
        </section>

        <div className="item-details-actions">
          {isOwner && (
            <>
              <button
                type="button"
                onClick={() => navigate(`/items/${item._id}/edit`)}
                className="edit-button"
              >
                Edit Item
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="delete-button"
              >
                Delete Item
              </button>
            </>
          )}

          {canClaim && (
            <Link
              to={`/items/${item._id}/claim`}
              className="claim-button"
            >
              Submit a Claim
            </Link>
          )}
        </div>

        {!user && item.type === "Found" && item.status === "Open" && (
          <p className="sign-in-message">
            <Link to="/sign-in">Sign in</Link> to submit a claim.
          </p>
        )}
      </div>
    </main>
  )
}

export default ItemDetails
