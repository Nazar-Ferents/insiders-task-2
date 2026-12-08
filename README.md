# Meeting Room Booking App

A web app for booking meeting rooms.

## Stack

Next.js, TypeScript, Tailwind CSS, Firebase (Authentication, Firestore), Zustand, React Hook Form, Zod

## Features

- Registration, login and persistent session (Firebase Auth tokens)
- Create, edit and delete meeting rooms
- Create, edit and cancel bookings with time conflict check
- Add members to a room by email with Admin or User role
- Join and leave bookings

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the app:

   ```bash
   npm run dev
   ```

3. Open http://localhost:3000

Firebase config is already included in `.env`, so no extra setup is needed. It is committed only to simplify the review of this test task.

To use your own Firebase project, enable Email/Password sign-in, create a Firestore database and replace the values in `.env`.

## Known limitations

- Booking permissions are checked in the UI; Firestore rules protect rooms only
- Time conflicts are checked on the client
