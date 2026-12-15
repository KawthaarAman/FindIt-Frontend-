import { useEffect, useState } from "react"
import { Link } from "react-router"
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { getAllItems, deleteItem } from "../../services/itemService"
import { useAuth } from "../../context/AuthContext"

const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL

const defaultCenter = [26.0667, 50.5577]

const itemIcon = L.divIcon({
  className: "my-item-map-marker",
  html: `<div style="
    background: #494460;
    width: 20px;
    height: 20px;
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 2px 6px rgba(0,0,0,0.4);
  "></div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13]
})

function MyItems() {
  const { user } = useAuth()

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchMyItems() {
      try {
        const data = await getAllItems()

        const myItems = data.filter((item) => {
          const ownerId = item.user?._id || item.user
          return String(ownerId) === String(user?._id || user?.id)
        })

        setItems(myItems)
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load your items"
        )
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchMyItems()
    }
  }, [user])

  async function handleDelete(itemId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this item?"
    )

    if (!confirmed) return

    try {
      await deleteItem(itemId)

      setItems((currentItems) =>
        currentItems.filter((item) => item._id !== itemId)
      )
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete item"
      )
    }
  }

  if (loading) return <p>Loading your items...</p>

  const itemsWithLocation = items.filter((item) => (
    item.latitude !== undefined &&
    item.longitude !== undefined &&
    Number.isFinite(Number(item.latitude)) &&
    Number.isFinite(Number(item.longitude))
  ))

  return (
    <main>
      <h1>My Items</h1>
      <p>Manage the items you have reported.</p>

      <Link to="/items/new">Report New Item</Link>

      {error && <p>{error}</p>}

      {items.length === 0 ? (
        <section>
          <h2>No items yet</h2>
          <p>You haven't reported any lost or found items.</p>
          <Link to="/items/new">Report Your First Item</Link>
        </section>
      ) : (
        <>
          <section className="my-items-map">
            <h2>My Reported Locations</h2>
            <p>
              View the locations of your reported lost and found items.
            </p>

            {itemsWithLocation.length > 0 ? (
              <MapContainer
                center={defaultCenter}
                zoom={10}
                scrollWheelZoom={false}
                style={{
                  height: "350px",
                  width: "100%",
                  borderRadius: "12px",
                  marginTop: "15px"
                }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {itemsWithLocation.map((item) => (
                  <Marker
                    key={item._id}
                    position={[
                      Number(item.latitude),
                      Number(item.longitude)
                    ]}
                    icon={itemIcon}
                  >
                    <Popup>
                      <strong>{item.title}</strong>
                      <p>{item.location}</p>
                      <p>{item.type} · {item.status}</p>
                      <Link to={`/items/${item._id}`}>
                        View Details
                      </Link>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            ) : (
              <p>No saved locations available yet.</p>
            )}
          </section>

          <section className="my-items-list">
            <h2>My Reported Items</h2>

            {items.map((item) => {
              const imageSrc = item.imageUrl
                ? item.imageUrl.startsWith("http")
                  ? item.imageUrl
                  : `${BACKEND_URL}${item.imageUrl}`
                : ""

              return (
                <article key={item._id}>
                  {imageSrc && (
                    <img
                      src={imageSrc}
                      alt={item.title}
                      width="200"
                    />
                  )}

                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <p>Category: {item.category}</p>
                  <p>Location: {item.location}</p>
                  <p>Type: {item.type}</p>
                  <p>Status: {item.status}</p>

                  <Link to={`/items/${item._id}`}>
                    View Details
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </article>
              )
            })}
          </section>
        </>
      )}
    </main>
  )
}

export default MyItems
