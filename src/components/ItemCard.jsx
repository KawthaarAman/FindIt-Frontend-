import { Link } from "react-router"

const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL

function ItemCard({ item }) {
  const imageSrc = item.imageUrl
    ? item.imageUrl.startsWith("http")
      ? item.imageUrl
      : `${BACKEND_URL}${item.imageUrl}`
    : ""

  return (
    <article>
      {imageSrc ? (
        <img
          src={imageSrc}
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
