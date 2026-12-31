# TooTravel (CC96 Travel)

## Overview

A travel booking demo with two sides: customers request a flight, hotel, cab or holiday package for a date, and a vendor works through those requests on a dashboard. Built to practise a two-role booking flow on React and Firestore. It is a demo, not a production booking system.

## Features

- Four services: Flights, Hotels, Cab Services and Holiday Packages
- Phone-number sign-in as a customer or as the demo vendor
- Customers book a service for a chosen date
- Vendor dashboard: view bookings, accept them, mark them completed, or delete them
- Bookings and users stored in Cloud Firestore

> **The sign-in is a simulation.** The one-time code is generated in the browser and shown on screen, so anyone can sign in as any number. Do not use it with real customers.

## Technology stack

React 19, Vite, Firebase (Cloud Firestore), plain CSS. Netlify configuration is included.

## How it works

1. Sign-in saves a record in the `phoneUsers` collection; the browser remembers the user in local storage.
2. A booking is written to the `bookings` collection with the customer's number, the vendor's number and the status `pending`.
3. The vendor dashboard moves it to `accepted` and then `completed`.

## Project structure

```text
src/
  App.jsx                    state, sign-in and booking handlers
  firebase.js                Firebase setup and Firestore functions
  components/homepage.jsx    landing page
  components/AuthModal.jsx   sign-in
  components/ServiceModal.jsx  booking form
  components/Dashboard.jsx   vendor dashboard
  data/                      service list and demo vendor
netlify.toml
```

## Installation

Needs Node.js 20.19+ or 22.12+ and a Firebase project with Firestore enabled.

```bash
git clone https://github.com/Ru-04/TooTravel.git
cd TooTravel
rm -rf node_modules package-lock.json    # the committed files were installed on Windows
npm install
```

Replace the configuration in `src/firebase.js` with your own project's, and write Firestore security rules before storing real data. No rules file is included.

## Running

```bash
npm run dev
npm run build      # output in dist/
```

To open the vendor dashboard, choose the vendor tab and sign in with `9876543210`.

## Testing

There are no automated tests. The production build succeeds after a clean install. `npm run lint` reports 2 errors and 1 warning. Live Firestore reads and writes have not been tested.

## Limitations

- Sign-in does not verify phone ownership.
- One hardcoded demo vendor.
- No prices, availability or payments.
- `npm run server` fails because `server.js` is not in the repository.

## Future improvements

- Use Firebase Phone Authentication and add security rules tied to the signed-in user.
- Support more than one vendor.

## Author

GitHub: https://github.com/Ru-04
