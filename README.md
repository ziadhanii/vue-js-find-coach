<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/9/95/Vue.js_Logo_2.svg" alt="Vue.js Logo" width="100"/>
</p>

# Find a Coach

## Project Description

**Find a Coach** is a modern web application built with Vue 3 that connects aspiring developers and professionals with experienced mentors and coaches. 

### The Problem It Solves
Finding the right mentor can be challenging. This platform bridges the gap between individuals seeking guidance in technical or career development and experts willing to share their knowledge and time. It provides a centralized place to find, evaluate, and contact potential coaches based on their specific areas of expertise.

### Key Features Highlights
- Interactive and dynamic coach directory.
- Expertise-based filtering.
- Secure user authentication and session management.
- Seamless coach registration process.
- Direct messaging system to request mentorship.

---

## Technologies Used

- **Framework:** Vue 3 (Composition API)
- **State Management:** Vuex 4
- **Routing:** Vue Router 4
- **Build Tool:** Vite
- **Backend / Database:** Firebase Realtime Database (REST API)
- **Authentication:** Firebase Authentication (REST API)

---

## Project Structure

```text
src/
├── components/       # Reusable UI, layout, and feature-specific components
│   ├── coaches/      # Coach-related components (e.g., CoachItem, CoachFilter)
│   ├── layout/       # Application layout components (e.g., Header)
│   ├── requests/     # Request-related components (e.g., RequestItem)
│   └── ui/           # Base UI elements (e.g., BaseButton, BaseCard, BaseDialog)
├── pages/            # View components mapped to routes
│   ├── auth/         # User Authentication (Login/Signup)
│   ├── coaches/      # Coaches List, Coach Details, Coach Registration
│   └── requests/     # Received Requests List
├── store/            # Vuex state management architecture
│   ├── modules/      # Vuex modules (auth, coaches, requests)
│   └── index.js      # Main Vuex store entry
├── router.js         # Vue Router configuration and navigation guards
├── App.vue           # Root Application Component
└── main.js           # Application Entry Point
```

---

## Installation Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v22.0.0 or higher recommended)
- npm (comes with Node.js) or yarn

### Clone repository
```sh
git clone <your-repository-url>
cd find-coach
```

### Install dependencies
```sh
npm install
```

### Environment Variables Setup & Database Configuration
This project is configured to use Firebase via its REST APIs. To set up your own backend:
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** (Email/Password).
3. Enable **Realtime Database** and set up appropriate read/write rules.
4. Replace the `BASE_URL` in the Vuex actions (`src/store/modules/coaches/actions.js` and `src/store/modules/requests/actions.js`) with your Firebase Realtime Database URL.
5. Replace the API key in the authentication URL in `src/store/modules/auth/actions.js` with your Firebase Web API Key.

---

## Running the Project

### Development mode
Run the Vite development server with hot-module replacement:
```sh
npm run dev
```

### Production mode
Compile and minify the application for production deployment:
```sh
npm run build
```
Preview the built production bundle locally:
```sh
npm run preview
```

---

## API Documentation

The application relies on Firebase REST APIs for backend operations.

### Authentication
- **User Registration:** 
  - `POST https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=[API_KEY]`
  - **Request Body:** `{ email, password, returnSecureToken: true }`
  - **Response:** `{ idToken, email, refreshToken, expiresIn, localId }`
- **User Login:**
  - `POST https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=[API_KEY]`
  - **Request Body:** `{ email, password, returnSecureToken: true }`
  - **Response:** `{ idToken, email, refreshToken, expiresIn, localId, registered }`

### Coaches
- **Fetch All Coaches:**
  - `GET https://[PROJECT_ID].firebasedatabase.app/coaches.json`
  - **Response:** JSON object mapping `coachId` to coach details.
- **Register as Coach:**
  - `PUT https://[PROJECT_ID].firebasedatabase.app/coaches/[USER_ID].json?auth=[TOKEN]`
  - **Auth:** Requires valid `idToken`.
  - **Request Body:** `{ firstName, lastName, areas, description, hourlyRate }`

### Requests
- **Send Mentorship Request:**
  - `POST https://[PROJECT_ID].firebasedatabase.app/requests/[COACH_ID].json`
  - **Request Body:** `{ userEmail, message }`
- **Fetch Received Requests:**
  - `GET https://[PROJECT_ID].firebasedatabase.app/requests/[COACH_ID].json?auth=[TOKEN]`
  - **Auth:** Requires valid `idToken`.
  - **Response:** JSON object mapping `requestId` to request details.

---

## Features

- **User Authentication:** Secure registration and login flow using Firebase Auth. Includes token management and auto-logout upon token expiration.
- **Coach Directory:** A comprehensive list of all registered coaches, displaying their name, expertise areas, and hourly rates.
- **Area Filtering:** Users can dynamically filter the coach directory by specific tags such as Frontend, Backend, or Career guidance.
- **Coach Profiles:** Detailed profile views for each coach, including their personalized description and contact options.
- **Coach Registration:** Authenticated users can easily register themselves as coaches by providing their details and areas of expertise.
- **Mentorship Requests:** Users can send direct, private messages to coaches to inquire about mentorship opportunities.
- **Request Management:** Coaches have a dedicated inbox to view and manage requests sent to them by interested users.
- **Route Protection:** Navigation guards ensure that only authenticated users can access specific pages (e.g., registering as a coach or viewing received requests).
- **Responsive UI:** Clean, mobile-friendly design ensuring accessibility across devices of all sizes.
