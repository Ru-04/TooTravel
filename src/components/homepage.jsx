export function HomePage({
  services,
  onExplore,
}) {
  return (
    <main className="home-page">

      <section className="top-banner">
        <div className="banner-overlay">

          <h1>
            Discover Premium Travel Services
          </h1>

          <p>
            Flights, hotels, tours and travel booking.
          </p>

        </div>
      </section>

      <section className="service-section">

        <h2>Popular Services</h2>

        <div className="services-grid">

          {services.map((service) => (
            <div
              className="service-card"
              key={service.id}
            >
              <img
                src={service.image}
                alt={service.label}
              />

              <div className="service-content">

                <h3>
                  {service.label}
                </h3>

                <p>
                  {service.description}
                </p>

                <button
                  className="book-btn"
                  onClick={() =>
                    onExplore(service)
                  }
                >
                  Explore
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

    </main>
  )
}