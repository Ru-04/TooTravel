import { useState } from 'react'

export function ServiceModal({
  service,
  onClose,
  onBook,
}) {
  const [date, setDate] =
    useState('')

  const [error, setError] =
    useState('')

  const submitBooking = () => {
    setError('')

    if (!date) {
      setError(
        'Please select booking date',
      )
      return
    }

    onBook({
      serviceId: service.id,
      date,
    })
  }

  return (
    <div className="modal-overlay">

      <div className="service-modal">

        <button
          className="close-btn"
          onClick={onClose}
        >
          ×
        </button>

        <img
          src={service.image}
          alt={service.label}
        />

        <h2>
          {service.label}
        </h2>

        <p>
          {service.description}
        </p>

        <div className="booking-section">

          <label>
            Select Travel Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />

        </div>

        {error && (
          <div className="modal-error">
            {error}
          </div>
        )}

        <button
          className="book-btn"
          onClick={submitBooking}
        >
          Book Now
        </button>

      </div>

    </div>
  )
}