import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap
} from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { getItemById, updateItem } from "../../services/itemService"

const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL

const defaultCenter = [26.0667, 50.5577]

const selectedIcon = L.divIcon({
  className: "selected-map-marker",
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

function LocationSelector({ onSelect }) {
  useMapEvents({
    click(event) {
      onSelect(event.latlng)
    }
  })

  return null
}

function MapCenter({ coordinates }) {
  const map = useMap()

  useEffect(() => {
    if (coordinates) {
      map.setView(
        [coordinates.latitude, coordinates.longitude],
        15
      )
    }
  }, [coordinates, map])

  return null
}

function EditItem() {
  const { itemId } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    date: "",
    type: "Lost"
  })

  const [coordinates, setCoordinates] = useState(null)

  const [image, setImage] = useState(null)
  const [currentImage, setCurrentImage] = useState("")
  const [preview, setPreview] = useState("")

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    async function fetchItem() {
      try {
        const item = await getItemById(itemId)

        setFormData({
          title: item.title || "",
          description: item.description || "",
          category: item.category || "",
          location: item.location || "",
          date: item.date
            ? new Date(item.date).toISOString().split("T")[0]
            : "",
          type: item.type || "Lost"
        })

        if (
          item.latitude !== undefined &&
          item.longitude !== undefined
        ) {
          setCoordinates({
            latitude: Number(item.latitude),
            longitude: Number(item.longitude)
          })
        }

        setCurrentImage(
          item.imageUrl
            ? item.imageUrl.startsWith("http")
              ? item.imageUrl
              : `${BACKEND_URL}${item.imageUrl}`
            : ""
        )
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load item")
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [itemId])

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }

  function handleMapClick(position) {
    setCoordinates({
      latitude: position.lat,
      longitude: position.lng
    })

    setError("")
  }

  function handleImageChange(event) {
    const selectedImage = event.target.files[0]

    if (!selectedImage) return

    if (!selectedImage.type.startsWith("image/")) {
      setError("Please select a valid image.")
      event.target.value = ""
      return
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.")
      event.target.value = ""
      return
    }

    setError("")
    setImage(selectedImage)
    setPreview(URL.createObjectURL(selectedImage))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!coordinates) {
      setError("Please select the location on the map.")
      return
    }

    try {
      setSubmitting(true)
      setError("")

      const data = new FormData()

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key])
      })

      data.append("latitude", coordinates.latitude)
      data.append("longitude", coordinates.longitude)

      if (image) {
        data.append("image", image)
      }

      await updateItem(itemId, data)

      navigate(`/items/${itemId}`)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update item")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p>Loading item...</p>

  return (
    <main>
      <h1>Edit Item</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="image">Upload New Image:</label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        {(preview || currentImage) && (
          <div>
            <p>{preview ? "New Image Preview:" : "Current Image:"}</p>
            <img
              src={preview || currentImage}
              alt="Item"
              width="200"
              style={{
                display: "block",
                objectFit: "cover",
                borderRadius: "12px"
              }}
            />
          </div>
        )}

        <div>
          <label htmlFor="category">Category:</label>
          <input
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="location">Location Name:</label>
          <input
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Example: Seef Mall"
            required
          />
        </div>

        <div>
          <label>Select Location on Map:</label>
          <p>Click on the map to change the item's location.</p>

          <MapContainer
            center={
              coordinates
                ? [coordinates.latitude, coordinates.longitude]
                : defaultCenter
            }
            zoom={coordinates ? 15 : 11}
            style={{
              height: "350px",
              width: "100%",
              borderRadius: "12px",
              marginTop: "10px"
            }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <LocationSelector onSelect={handleMapClick} />

            <MapCenter coordinates={coordinates} />

            {coordinates && (
              <Marker
                position={[
                  coordinates.latitude,
                  coordinates.longitude
                ]}
                icon={selectedIcon}
              />
            )}
          </MapContainer>

          {coordinates ? (
            <p>
              Selected coordinates:{" "}
              {coordinates.latitude.toFixed(5)},{" "}
              {coordinates.longitude.toFixed(5)}
            </p>
          ) : (
            <p>No location selected yet. Please select it on the map.</p>
          )}
        </div>

        <div>
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="type">Type:</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save Changes"}
        </button>

        <button
          type="button"
          onClick={() => navigate(`/items/${itemId}`)}
        >
          Cancel
        </button>
      </form>
    </main>
  )
}

export default EditItem
