import { useEffect, useState } from 'react'

import './App.css'

import { Dashboard } from './components/Dashboard.jsx'
import { AuthModal } from './components/AuthModal.jsx'
import { HomePage } from './components/homepage.jsx'
import { ServiceModal } from './components/ServiceModal.jsx'

import {
  createBooking,
  getBookingsForUser,
  getVendorBookings,
  updateBookingStatus,
  deleteBooking,
  logout,
} from './firebase.js'

import { demoVendors } from './data/vendors.js'
import { serviceTypes } from './data/seed.js'

function App() {

  const [showAuthModal, setShowAuthModal] = useState(false)
  const [bookings, setBookings] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [toast, setToast] = useState('')
  const [showDashboard, setShowDashboard] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [selectedService, setSelectedService] = useState(null)

  const vendor = {
    id: '9876543210-vendor',
    phone: '9876543210',
    role: 'vendor',
    name: 'Demo Vendor',
  }

  /* =========================
     TOAST
  ========================= */

  const showToast = (message) => {
    setToast(message)

    setTimeout(() => {
      setToast('')
    }, 3000)
  }

  /* =========================
     LOAD SAVED USER
  ========================= */

  useEffect(() => {
    const savedUser = localStorage.getItem('cc96-current-user')
    console.log("CURRENT USER OBJECT:", currentUser)

    if (savedUser) {
      const parsed = JSON.parse(savedUser)
      setCurrentUser(parsed)

      if (parsed.role === 'vendor') {
        setShowDashboard(true)
      }
    }
  }, [])

  /* =========================
     🔥 DEBUG + FETCH BOOKINGS (FIXED)
  ========================= */

  useEffect(() => {
    if (!currentUser) return

    if (currentUser.role === 'vendor') {

      console.log("LOGIN VENDOR PHONE:", currentUser.phone)

      getVendorBookings(currentUser.phone)
        .then((data) => {
          console.log("BOOKINGS FROM FIREBASE:", data)
          setBookings(data)
        })
        .catch(console.error)

    } else {

      getBookingsForUser(currentUser)
        .then((data) => {
          setBookings(data)
        })
        .catch(console.error)
    }

  }, [currentUser])

  /* =========================
     CREATE BOOKING
  ========================= */

  const handleBook = async ({ serviceId, date }) => {

    if (!currentUser) {
      setShowAuthModal(true)
      return
    }

    const booking = {
      customerId: currentUser.phone,
      customerName: currentUser.phone,
      vendorId: vendor.phone,
      serviceId,
      date,
      status: 'pending',
    }

    const saved = await createBooking(booking)

    setBookings((prev) => [saved, ...prev])

    showToast('Booking Created Successfully')

    setSelectedService(null)
  }

  /* =========================
     UPDATE BOOKING
  ========================= */

  const handleUpdateBooking = async (bookingId, update) => {

    await updateBookingStatus(bookingId, update.status)

    setBookings((current) =>
      current.map((booking) =>
        booking.id === bookingId
          ? { ...booking, ...update }
          : booking
      )
    )
  }

  /* =========================
     DELETE BOOKING
  ========================= */

  const handleDeleteBooking = async (bookingId) => {

    await deleteBooking(bookingId)

    setBookings((current) =>
      current.filter((b) => b.id !== bookingId)
    )

    showToast('Booking Deleted')
  }

  /* =========================
     LOGOUT
  ========================= */

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error(error)
    }

    localStorage.removeItem('cc96-current-user')

    setCurrentUser(null)
    setShowDashboard(false)
    setShowMenu(false)
    setSelectedService(null)

    showToast('Logged Out Successfully')
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">

        <div className="logo">CC96 Travel</div>

        <div className="nav-links">
          <button>Flights</button>
          <button>Hotels</button>
          <button>Holidays</button>
          <button>Cabs</button>
        </div>

        <div className="nav-right">

          {!currentUser ? (
            <button
              className="login-btn"
              onClick={() => setShowAuthModal(true)}
            >
              Login or Create Account
            </button>

          ) : (
            <div className="profile-wrapper">

              <div
                className="profile-icon"
                onClick={() => setShowMenu((open) => !open)}
              >
                {currentUser.phone?.charAt(0)}
              </div>

              {showMenu && (
                <div className="profile-menu">

                  <div className="profile-menu-item">
                    {currentUser.role === 'vendor'
                      ? 'Vendor Account'
                      : 'Customer Account'}
                  </div>

                  <button onClick={handleLogout}>
                    Logout
                  </button>

                </div>
              )}

            </div>
          )}

        </div>
      </header>

      {/* TOAST */}
      {toast && <div className="toast-message">{toast}</div>}

      {/* HOME */}
      {!showDashboard && (
        <HomePage
          services={serviceTypes}
          onExplore={(service) => setSelectedService(service)}
        />
      )}

      {/* DASHBOARD */}
      {showDashboard && currentUser?.role === 'vendor' && (
        <Dashboard
          user={currentUser}
          bookings={bookings}
          vendor={vendor}
          serviceTypes={serviceTypes}
          onUpdateBooking={handleUpdateBooking}
          onDeleteBooking={handleDeleteBooking}
          onLogout={handleLogout}
        />
      )}

      {/* AUTH MODAL */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={(data) => {
            setCurrentUser(data)

            localStorage.setItem(
              'cc96-current-user',
              JSON.stringify(data)
            )

            if (data.isNewUser) {
              showToast('Account Created Successfully')
            } else {
              showToast('Login Successful')
            }

            setShowDashboard(data.role === 'vendor')
            setShowAuthModal(false)
          }}
        />
      )}

      {/* SERVICE MODAL */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBook={handleBook}
        />
      )}

    </div>
  )
}

export default App