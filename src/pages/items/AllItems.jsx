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
import { getAllItems } from "../../services/itemService"
import ItemCard from "../../components/ItemCard"

const defaultCenter = [26.0667, 50.5577]

const itemIcon = L.divIcon({
  className: "item-map-marker",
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

function AllItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchItems() {
      try {
        const data = await getAllItems()
        setItems(data)
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load items"
        )
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  if (loading) return <p>Loading items...</p>

  if (error) return <p>{error}</p>

  const itemsWithLocation = items.filter((item) => (
    item.latitude !== undefined &&
    item.longitude !== undefined &&
    Number.isFinite(Number(item.latitude)) &&
    Number.isFinite(Number(item.longitude))
  ))

  return (
    <main>
      <h1>Lost & Found Items</h1>

      {items.length === 0 ? (
        <p>No items found yet.</p>
      ) : (
        <>
          <section className="all-items-map">
            <h2>Item Locations</h2>
            <p>
              Explore the locations of reported lost and found items.
              Click on a marker to see more details.
            </p>

            {itemsWithLocation.length > 0 ? (
              <MapContainer
                center={defaultCenter}
                zoom={10}
                scrollWheelZoom={false}
                style={{
                  height: "400px",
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
                      <p>
                        {item.type} · {item.status}
                      </p>
                      <Link to={`/items/${item._id}`}>
                        View Details
                      </Link>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            ) : (
              <p>No item locations available yet.</p>
            )}
          </section>

          <section className="all-items-list">
            <h2>Recently Reported Items</h2>

            <div>
              {items.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default AllItems
