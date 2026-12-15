import { useState } from "react"
import { useNavigate } from "react-router"
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents
} from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { createItem } from "../../services/itemService"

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

function AddItem() {
  const navigate = useNavigate()

  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState("")
  const [coordinates, setCoordinates] = useState(null)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    date: "",
    type: "Lost"
  })

  function handleChange(event) {
    setError("")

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

      await createItem(data)

      navigate("/my-items")
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to report item"
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main>
      <h1>Report an Item</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Item Title:</label>
          <input
            type="text"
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
          <label htmlFor="image">Upload Image:</label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        {preview && (
          <div>
            <p>Image Preview:</p>
            <img
              src={preview}
              alt="Selected item"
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
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Accessories">Accessories</option>
            <option value="Documents">Documents</option>
            <option value="Keys">Keys</option>
            <option value="Bags">Bags</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="location">Location Name:</label>
          <input
            type="text"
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
          <p>Click on the map to mark where the item was lost or found.</p>

          <MapContainer
            center={defaultCenter}
            zoom={11}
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
            <p>No location selected yet.</p>
          )}
        </div>

        <div>
          <label htmlFor="date">Date Lost / Found:</label>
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
          <label htmlFor="type">Report Type:</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          >
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Report"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
        >
          Cancel
        </button>
      </form>
    </main>
  )
}

export default AddItem
