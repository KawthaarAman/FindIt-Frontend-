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

      <p>{item.category}</p>

      <p>{item.location}</p>

      <p>
        {item.type} · {item.status}
      </p>

      <Link to={`/items/${item._id}`}>
        View Details
      </Link>
    </article>
  )
}

export default ItemCard
