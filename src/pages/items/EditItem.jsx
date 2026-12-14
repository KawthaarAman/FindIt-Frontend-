
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getItemById, updateItem } from "../../services/itemService"

function EditItem() {
  const { itemId } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    category: "",
    location: "",
    date: "",
    type: "Lost"
  })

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
          imageUrl: item.imageUrl || "",
          category: item.category || "",
          location: item.location || "",
          date: item.date ? new Date(item.date).toISOString().split("T")[0] : "",
          type: item.type || "Lost"
        })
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

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      setSubmitting(true)
      setError("")

      await updateItem(itemId, formData)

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

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label>Image URL</label>
        <input
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
        />

        <label>Category</label>
        <input
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Type</label>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>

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
