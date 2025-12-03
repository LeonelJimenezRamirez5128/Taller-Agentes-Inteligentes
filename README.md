# Appointment Calendar App

## Overview
The Appointment Calendar App is a web application designed to manage appointments efficiently. It features a calendar interface for selecting dates, a form for creating new appointments, and a list to display scheduled appointments. This application is built using TypeScript, React for the client-side, and Node.js with Express for the server-side.

## Features
- Interactive calendar for date selection
- Form to create new appointments
- List view of scheduled appointments
- RESTful API for managing appointments
- TypeScript for type safety and better development experience

## Project Structure
```
appointment-calendar-app
├── README.md
├── package.json
├── tsconfig.json
├── .gitignore
├── .env.example
├── client
│   ├── package.json
│   ├── tsconfig.json
│   ├── public
│   │   └── index.html
│   └── src
│       ├── main.tsx
│       ├── App.tsx
│       ├── index.css
│       ├── components
│       │   ├── Calendar.tsx
│       │   ├── AppointmentForm.tsx
│       │   └── AppointmentList.tsx
│       ├── hooks
│       │   └── useAppointments.ts
│       ├── pages
│       │   └── Dashboard.tsx
│       └── types
│           └── index.ts
├── server
│   ├── package.json
│   ├── tsconfig.json
│   └── src
│       ├── index.ts
│       ├── app.ts
│       ├── routes
│       │   └── appointments.ts
│       ├── controllers
│       │   └── appointmentsController.ts
│       ├── services
│       │   └── appointmentService.ts
│       ├── models
│       │   └── appointment.ts
│       ├── db
│       │   └── client.ts
│       └── types
│           └── index.ts
└── prisma
    └── schema.prisma
```

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)
- TypeScript (installed globally)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd appointment-calendar-app
   ```

2. Install dependencies for the client:
   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:
   ```
   cd ../server
   npm install
   ```

4. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in the required values.

### Running the Application
1. Start the server:
   ```
   cd server
   npm run start
   ```

2. Start the client:
   ```
   cd ../client
   npm run start
   ```

3. Open your browser and navigate to `http://localhost:3000` to access the application.

## Usage
- Use the calendar to select a date for your appointment.
- Fill out the appointment form and submit to create a new appointment.
- View all scheduled appointments in the list below the calendar.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.