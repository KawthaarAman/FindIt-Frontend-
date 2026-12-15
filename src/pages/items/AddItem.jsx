import { useState } from "react"
import { useNavigate } from "react-router"
import { createItem } from "../../services/itemService"

function AddItem() {
  const navigate = useNavigate()

  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState("")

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

    try {
      setSubmitting(true)
      setError("")

      const data = new FormData()

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key])
      })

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

      <p className="error">{error}</p>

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
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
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
