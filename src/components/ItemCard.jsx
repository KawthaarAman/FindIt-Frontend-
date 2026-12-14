import { Link } from "react-router"

function ItemCard({ item }) {
  return (
    <article>
      {item.imageUrl ? (
        <img
          src={item.imageUrl}
          alt={item.title}
          width="200"
        />
      ) : (
        <p>No image available</p>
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
    </article>
  )
}

export default ItemCard