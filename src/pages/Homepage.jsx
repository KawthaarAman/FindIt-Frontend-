import { Link } from "react-router"

function Homepage() {
  return (
    <main className="homepage">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">LOST SOMETHING? FOUND SOMETHING?</p>

          <h1>
            Every Lost Item
            <br />
            Deserves to Be Found.
          </h1>

          <p>
            FindIt helps people reconnect with their lost belongings
            and return found items to their rightful owners.
          </p>

          <div className="hero-buttons">
            <Link to="/items">Browse Items</Link>
            <Link to="/items/new">Report an Item</Link>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How FindIt Works</h2>

        <div className="steps">
          <div>
            <h3>01. Report</h3>
            <p>
              Report an item you lost or found by adding its details.
            </p>
          </div>

          <div>
            <h3>02. Discover</h3>
            <p>
              Browse reports and search for items that match yours.
            </p>
          </div>

          <div>
            <h3>03. Reconnect</h3>
            <p>
              Submit a claim and reconnect with your belongings.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Homepage