import './Dashboard.css'

export function Dashboard({
  user,
  bookings,
  onUpdateBooking,
  onDeleteBooking,
}) {

  const totalBookings =
    bookings.length

  const pendingBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        'pending',
    ).length

  const acceptedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        'accepted',
    ).length

  const completedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        'completed',
    ).length

  return (
    <div className="vendor-dashboard">

      {/* HERO */}
      <div className="vendor-hero">

        <div>

          <p className="vendor-tag">
            Vendor Dashboard
          </p>

          <h1>
            Hello,
            {' '}
            {user.name ||
              'Vendor'}
          </h1>

          <p className="vendor-subtitle">
            Manage travel booking
            requests and customer
            services.
          </p>

        </div>

      </div>

      {/* STATS */}
      <div className="vendor-stats">

        <div className="stat-card">

          <h3>
            Total Bookings
          </h3>

          <strong>
            {totalBookings}
          </strong>

        </div>

        <div className="stat-card">

          <h3>
            Pending Jobs
          </h3>

          <strong>
            {pendingBookings}
          </strong>

        </div>

        <div className="stat-card">

          <h3>
            Accepted Jobs
          </h3>

          <strong>
            {acceptedBookings}
          </strong>

        </div>

        <div className="stat-card">

          <h3>
            Completed Jobs
          </h3>

          <strong>
            {completedBookings}
          </strong>

        </div>

      </div>

      {/* BOOKINGS */}
      <div className="booking-section-vendor">

        <div className="section-top">

          <h2>
            Service Requests
          </h2>

        </div>

        {bookings.length === 0 ? (

          <div className="empty-state">

            No booking requests yet

          </div>

        ) : (

          <div className="booking-grid">

            {bookings.map(
              (booking) => (

                <div
                  className="vendor-booking-card"
                  key={booking.id}
                >

                  {/* STATUS */}
                  <div className="booking-header">

                    <span
                      className={`booking-status ${booking.status}`}
                    >
                      {booking.status}
                    </span>

                  </div>

                  {/* SERVICE */}
                  <h3>
                    {booking.serviceId}
                  </h3>

                  {/* CUSTOMER */}
                  <p>

                    <strong>
                      Customer:
                    </strong>

                    {' '}
                    {booking.customerName}

                  </p>

                  {/* DATE */}
                  <p>

                    <strong>
                      Travel Date:
                    </strong>

                    {' '}
                    {booking.date}

                  </p>

                  {/* ACTIONS */}
                  <div className="booking-actions">

                    {/* PENDING */}
                    {booking.status ===
                      'pending' && (

                      <button
                        className="accept-btn"
                        onClick={() =>
                          onUpdateBooking(
                            booking.id,
                            {
                              status:
                                'accepted',
                            },
                          )
                        }
                      >
                        Accept Job
                      </button>

                    )}

                    {/* ACCEPTED */}
                    {booking.status ===
                      'accepted' && (

                      <button
                        className="complete-btn"
                        onClick={() =>
                          onUpdateBooking(
                            booking.id,
                            {
                              status:
                                'completed',
                            },
                          )
                        }
                      >
                        Mark Completed ✓
                      </button>

                    )}

                    {/* COMPLETED */}
                    {booking.status ===
                      'completed' && (

                      <div className="completed-wrapper">

                        <div className="completed-box">

                          Job Completed ✓

                        </div>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            onDeleteBooking(
                              booking.id,
                            )
                          }
                        >
                          ✕ Delete
                        </button>

                      </div>

                    )}

                  </div>

                </div>

              ),
            )}

          </div>

        )}

      </div>

    </div>
  )
}