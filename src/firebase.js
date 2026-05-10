import { initializeApp } from 'firebase/app'

import {
  getAuth,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  setDoc,
  getDoc,
  doc,
  query,
  where,
  serverTimestamp,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDlnonUt89ckPRFm_5N7wZS6vCzJ5dGsKM',
  authDomain: 'cc96-booking-app.firebaseapp.com',
  projectId: 'cc96-booking-app',
  storageBucket:
    'cc96-booking-app.firebasestorage.app',
  messagingSenderId: '328450922799',
  appId:
    '1:328450922799:web:99cd18b26ed1c8811f69da',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

export const db = getFirestore(app)

/* =========================
   USERS
========================= */

export async function savePhoneUser(
  phone,
  role,
) {
  const userRef = doc(
    db,
    'phoneUsers',
    `${phone}-${role}`,
  )

  await setDoc(userRef, {
    id: `${phone}-${role}`,
    phone,
    role,
    createdAt: serverTimestamp(),
  })
}

export async function getPhoneUser(
  phone,
  role,
) {
  const userRef = doc(
    db,
    'phoneUsers',
    `${phone}-${role}`,
  )

  const snapshot = await getDoc(userRef)

  if (snapshot.exists()) {
    return snapshot.data()
  }

  return null
}

/* =========================
   CREATE BOOKING
========================= */

export async function createBooking(
  booking,
) {
  const bookingsRef = collection(
    db,
    'bookings',
  )

  // IMPORTANT:
  // vendorId MUST be same for ALL users
  // use vendor phone/id consistently

  const bookingData = {
    ...booking,

    // FORCE STRING
    vendorId:
      booking.vendorId?.toString(),

    customerId:
      booking.customerId?.toString(),

    status:
      booking.status || 'pending',

    createdAt:
      serverTimestamp(),
  }

  const docRef = await addDoc(
    bookingsRef,
    bookingData,
  )

  return {
    id: docRef.id,
    ...bookingData,
  }
}

/* =========================
   CUSTOMER BOOKINGS
========================= */

export async function getBookingsForUser(
  user,
) {
  const bookingsRef = collection(
    db,
    'bookings',
  )

  const q = query(
    bookingsRef,
    where(
      'customerId',
      '==',
      String(user.phone)
    ),
  )

  const snapshot = await getDocs(q)

  return snapshot.docs.map(
    (docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }),
  )
}

/* =========================
   FETCH ALL BOOKINGS
   FOR VENDOR
========================= */

export async function getVendorBookings(vendorPhone) {
  const bookingsRef = collection(db, 'bookings')

  const q = query(
    bookingsRef,
    where('vendorId', '==', String(vendorPhone))
  )

  const snapshot = await getDocs(q)

  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }))
}

/* =========================
   UPDATE STATUS
========================= */

export async function updateBookingStatus(
  bookingId,
  status,
) {
  await updateDoc(
    doc(db, 'bookings', bookingId),
    {
      status,
      updatedAt:
        serverTimestamp(),
    },
  )
}

/* =========================
   DELETE BOOKING
========================= */

export async function deleteBooking(
  bookingId,
) {
  await deleteDoc(
    doc(
      db,
      'bookings',
      bookingId,
    ),
  )
}

/* =========================
   LOGOUT
========================= */

export async function logout() {
  await signOut(auth)
}

export { onAuthStateChanged }