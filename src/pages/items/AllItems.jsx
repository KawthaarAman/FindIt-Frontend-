import { useEffect, useState } from "react"
import { getAllItems } from "../../services/itemService"
import ItemCard from "../../components/ItemCard"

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

  return (
    <main>
      <h1>Lost & Found Items</h1>

      {items.length === 0 ? (
        <p>No items found yet.</p>
      ) : (
        <div>
          {items.map((item) => (
            <ItemCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </main>
  )
}

export default AllItems