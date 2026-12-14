# FindIt – Frontend

## Overview

FindIt is a web application that helps people find their lost belongings or report items they have found.

Users can create an account, report lost or found items, upload pictures, and provide details such as the item's name, description, category, location, and date.

If someone finds an item that belongs to another person, the owner can submit a claim request. The person who reported the found item can review the request and accept or reject it.

The main goal of FindIt is to make it easier for people to find and return lost belongings.

## Live Application

The application has not been deployed yet.

- **Frontend:** [Deployed Frontend URL]()
- **Backend API:** [Deployed Backend URL]()
- **Frontend Repository:** [FindIt Frontend](https://github.com/KawthaarAman/FindIt-Frontend-.git)
- **Backend Repository:** [FindIt Backend](https://github.com/KawthaarAman/FindIt-Backend-.git)

## Screenshots

### Home Page

![Home Page](./image10.png)

### Sign Up and Sign In

![Sign Up](./image8.png)

### Dashboard

![Dashboard](./image6.png)

### Browse Items

### Report an Item

### Item Details

### My Reports

### My Claims

## Technologies Used

- React
- Vite
- React Router
- Axios
- Leaflet
- React Leaflet
- CSS

## Features

- User registration and login
- Authentication and protected routes
- Report lost items
- Report found items
- Upload item images
- Browse all reported items
- Search and filter items by category, type, and location
- View detailed item information
- Create, edit, and delete item reports
- Submit requests to claim found items
- Accept or reject claim requests
- View personal reports
- View submitted and received claims
- Dashboard with lost and found statistics
- Potential matches between lost and found items

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── auth/
│   │   ├── SigninPage.jsx
│   │   └── SignupPage.jsx
│   ├── Dashboard.jsx
│   └── Homepage.jsx
├── services/
│   ├── api.js
│   ├── authService.js
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

The FindIt backend API must be running before starting the frontend.

**Backend Repository:** [FindIt Backend](https://github.com/KawthaarAman/FindIt-Backend-.git)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/KawthaarAman/FindIt-Frontend-.git
cd FindIt-Frontend-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

Make sure the URL matches the port where your backend server is running.

### 4. Start the development server

```bash
npm run dev
```

Open the local development URL:

```text
http://localhost:5173
```

## Application Routes

| Route | Page | Access |
|---|---|---|
| `/` | Home Page | Public |
| `/sign-up` | Sign Up | Public |
| `/sign-in` | Sign In | Public |
| `/dashboard` | Dashboard | Authenticated |
| `/items` | Browse Items | Public |
| `/items/add` | Report an Item | Authenticated |
| `/items/my` | My Reports | Authenticated |
| `/items/:id` | Item Details | Public |
| `/items/:id/edit` | Edit Item | Owner Only |
| `/claims` | My Claims | Authenticated |
| `/claims/:id` | Claim Details | Authorized User |

## User Stories

- As a user, I want to create an account and log in so I can access the FindIt platform.
- As a user, I want to browse reported items so I can search for my lost belongings.
- As a user, I want to report a lost item so others can help me find it.
- As a user, I want to report a found item so its owner can find it.
- As a user, I want to upload item pictures so people can identify the items easily.
- As a user, I want to view item details so I can learn more about a lost or found item.
- As a user, I want to search for items by keyword so I can find specific belongings.
- As a user, I want to filter items by category, type, and location so I can find relevant results.
- As a user, I want to edit my item reports so I can update incorrect or outdated information.
- As a user, I want to delete my item reports so I can remove posts that are no longer needed.
- As a user, I want to submit a claim request so I can prove that a found item belongs to me.
- As a user, I want to view my submitted claims so I can track their status.
- As a user, I want to accept or reject claim requests for items I have found.
- As a user, I want to view my dashboard so I can see an overview of lost and found items.
- As a user, I want to see potential matches between lost and found items so I can find my belongings more easily.

## Future Enhancements

- **In-App Messaging:** Allow users to communicate directly with each other through the platform.
- **Notifications:** Notify users when they receive new claim requests or when their request status changes.
- **Advanced Search and Filters:** Allow users to filter items by category, type, date, and location.
- **Potential Item Matching:** Suggest possible matches between lost and found items based on their descriptions, categories, and locations.
- **Interactive Map:** Allow users to view reported items based on their locations.
- **Email Notifications:** Send email updates when claim requests are accepted or rejected.

## Credits

- [React](https://react.dev/) – Frontend library.
- [Vite](https://vite.dev/) – Development server and build tool.
- [React Router](https://reactrouter.com/) – Application routing.
- [Axios](https://axios-http.com/) – HTTP requests to the backend API.
- [Leaflet](https://leafletjs.com/) – Interactive maps.
- [React Leaflet](https://react-leaflet.js.org/) – React components for Leaflet maps.
- [ChatGPT](https://chatgpt.com/) – Assistance with UI styling, CSS improvements, and documentation.