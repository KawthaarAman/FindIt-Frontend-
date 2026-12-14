# FindIt – Frontend

## Overview

FindIt is a web application that helps people find their lost belongings or report items they have found.

Users can create an account, sign in, report lost or found items, and provide important details such as the item's title, description, category, location, date, and image URL.

Users can browse reported items and view their details. If someone recognizes a found item as their own, they can submit a claim request. The person who reported the found item can review the request and accept or reject it.

When a claim is accepted, the item status is automatically updated to Returned, and any other pending claims for that item are rejected.

The main goal of FindIt is to make it easier for people to report, find, and return lost belongings.

## Live Application

The application has not been deployed yet.

- **Frontend:** Not deployed yet
- **Backend API:** Not deployed yet
- **Frontend Repository:** [FindIt Frontend](https://github.com/KawthaarAman/FindIt-Frontend-.git)
- **Backend Repository:** [FindIt Backend](https://github.com/KawthaarAman/FindIt-Backend-.git)

## Screenshots

### Home Page

![Home Page]()

### Sign Up and Sign In

![Sign Up](./.png)

### Dashboard

![Dashboard](./.png)

### Browse Items

### Report an Item

### Item Details

### My Items

### My Claims

### Manage Claims

## Technologies Used

- React
- Vite
- React Router
- Axios
- CSS
- JavaScript

## Features

- User registration and login
- Authentication using JWT
- Protected routes for authenticated users
- Report lost items
- Report found items
- Add item details, including title, description, category, location, date, and image URL
- Browse all reported items
- View detailed item information
- View and manage personal item reports
- Update and delete item reports
- Submit claim requests for found items
- View submitted claims and track their status
- View and manage received claim requests
- Accept or reject claim requests
- Automatically update an item to Returned when a claim is accepted
- Automatically reject other pending claims for the same item

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   └── ItemCard.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── auth/
│   │   ├── SigninPage.jsx
│   │   └── SignupPage.jsx
│   ├── items/
│   │   ├── AllItems.jsx
│   │   ├── ItemDetails.jsx
│   │   ├── AddItem.jsx
│   │   └── MyItems.jsx
│   ├── claims/
│   │   ├── SubmitClaim.jsx
│   │   ├── MyClaims.jsx
│   │   └── ManageClaims.jsx
│   ├── Dashboard.jsx
│   └── Homepage.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── itemService.js
│   └── claimService.js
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
| `/items` | Browse Items | Public |
| `/items/:itemId` | Item Details | Public |
| `/dashboard` | Dashboard | Authenticated |
| `/items/new` | Report an Item | Authenticated |
| `/my-items` | My Items | Authenticated |
| `/items/:itemId/claim` | Submit a Claim | Authenticated |
| `/my-claims` | My Claims | Authenticated |
| `/manage-claims` | Manage Claims | Authenticated |

## User Stories

- As a user, I want to create an account and sign in so I can access the FindIt platform.
- As a user, I want to browse reported items so I can look for my lost belongings.
- As a user, I want to report a lost item so others can help me find it.
- As a user, I want to report a found item so its owner can identify and claim it.
- As a user, I want to provide item details and location so others can recognize the item.
- As a user, I want to view item details so I can learn more about a reported item.
- As a user, I want to manage my reports so I can update or remove them when needed.
- As a user, I want to submit a claim request so I can identify an item that belongs to me.
- As a user, I want to view my submitted claims so I can track their status.
- As a user, I want to review claims submitted for my found items.
- As a user, I want to accept or reject claim requests so I can manage the return of found items.

## Future Enhancements

- **Advanced Search and Filters:** Allow users to search and filter items by keywords, category, type, date, and location.
- **Interactive Map:** Allow users to select and view reported item locations on an interactive map.
- **Potential Item Matching:** Suggest possible matches between lost and found items based on their descriptions, categories, and locations.
- **In-App Messaging:** Allow users to communicate directly with each other through the platform.
- **Notifications:** Notify users when they receive new claim requests or when their claim status changes.
- **Email Notifications:** Send email updates when claim requests are accepted or rejected.
- **Image Upload:** Allow users to upload item images directly instead of providing an image URL.

## Credits

- [React](https://react.dev/) – Frontend library.
- [Vite](https://vite.dev/) – Development server and build tool.
- [React Router](https://reactrouter.com/) – Application routing.
- [Axios](https://axios-http.com/) – HTTP requests to the backend API.
- [ChatGPT](https://chatgpt.com/) – Assistance with UI styling, CSS improvements, and documentation.
