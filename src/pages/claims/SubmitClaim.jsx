import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { createClaim } from "../../services/claimService"

function SubmitClaim() {
  const { itemId } = useParams()
  const navigate = useNavigate()

  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      setSubmitting(true)
      setError("")

      await createClaim({
        item: itemId,
        message
      })

      navigate("/my-claims")
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to submit your claim"
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main>
      <h1>Submit a Claim</h1>
      <p>
        Explain why you believe this item belongs to you.
      </p>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="message">Your Message:</label>

          <textarea
            id="message"
            name="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Describe the item and provide details that can help verify your ownership..."
            required
          />
        </div>

        <button type="submit" disabled={submitting || !message.trim()}>
          {submitting ? "Submitting..." : "Submit Claim"}
        </button>

        <button
          type="button"
          onClick={() => navigate(-1)}
        >
          Cancel
        </button>
      </form>
    </main>
  )
}

export default SubmitClaim
