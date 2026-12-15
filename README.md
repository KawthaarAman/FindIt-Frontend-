# FindIt – Frontend

## Overview

FindIt is a web application that helps people find their lost belongings or report items they have found.

Users can create an account, sign in, report lost or found items, and provide important details such as the item's title, description, category, location, date, and image.

Users can browse reported items and view their details. If someone recognizes a found item as their own, they can submit a claim request. The person who reported the found item can review the request and accept or reject it.

When a claim is accepted, the item status is automatically updated to Returned, and any other pending claims for that item are rejected.

The application also provides interactive maps that allow users to select item locations and view reported items geographically.

The main goal of FindIt is to make it easier for people to report, find, and return lost belongings.

## Live Application

The application has not been deployed yet.

- **Frontend:** Not deployed yet
- **Backend API:** Not deployed yet
- **Frontend Repository:** [FindIt Frontend](https://github.com/KawthaarAman/FindIt-Frontend-.git)
- **Backend Repository:** [FindIt Backend](https://github.com/KawthaarAman/FindIt-Backend-.git)

## Screenshots

### Sign Up 
![Sign Up](image17.png)

### Sign In 
![Sign In](image18.png)

### Home Page
![Home Page](./image20.png) 
![Home Page](./image19.png) 

### Dashboard
![Dashboard](./image16.png) 
![Dashboard](./image15.png) 

### Lost & found items 
![Browse Item](./image14.png) 
![Browse Item](./image13.png) 

### Report Item
![Report an Item](./image12.png)
![Report an Item](./image11.png)

### My Items
![My Items](image10.png)
![My Items](image9.png)

### Item Details 
![Item Details](image8.png)
![Item Details](image7.png)

### Submit Claim
![Submit a claim](image6.png)

### My Claims 
![My Claims](image4.png)
![My Claims](image5.png)

### Manage Claims 
![Manage Claims](image3.png)
![Manage Claims](image2.png)

## Technologies Used

- React
- Vite
- JavaScript
- React Router
- Axios
- CSS
- Leaflet
- React Leaflet
- Multer (handled by the backend for image uploads)

## Features

- User registration and login
- Authentication using JWT
- Protected routes for authenticated users
- Report lost items
- Report found items
- Add item details, including title, description, category, location, date, and image
- Upload item images directly from the device
- Image previews before submitting item reports
- Browse all reported items
- View detailed item information
- Interactive maps using Leaflet
- Select item locations directly on the map
- Store item latitude and longitude coordinates
- View reported item locations on a map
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
│   │   ├── EditItem.jsx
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
| `/items/:itemId/edit` | Edit an Item | Authenticated |
| `/my-items` | My Items | Authenticated |
| `/items/:itemId/claim` | Submit a Claim | Authenticated |
| `/my-claims` | My Claims | Authenticated |
| `/manage-claims` | Manage Claims | Authenticated |

## User Stories

- As a user, I want to create an account and sign in so I can access the FindIt platform.
- As a user, I want to browse reported items so I can look for my lost belongings.
- As a user, I want to report a lost item so others can help me find it.
- As a user, I want to report a found item so its owner can identify and claim it.
- As a user, I want to upload an image so others can recognize the reported item.
- As a user, I want to select an item's location on a map so others can identify where it was lost or found.
- As a user, I want to view item details so I can learn more about a reported item.
- As a user, I want to manage my reports so I can update or remove them when needed.
- As a user, I want to submit a claim request so I can identify an item that belongs to me.
- As a user, I want to view my submitted claims so I can track their status.
- As a user, I want to review claims submitted for my found items.
- As a user, I want to accept or reject claim requests so I can manage the return of found items.

## Image Upload

The frontend allows users to select images directly from their devices when reporting or updating an item.

- Users can preview selected images before submitting a report.
- Images are sent to the backend using FormData.
- The backend uses Multer to process and store uploaded images.
- Uploaded images are displayed in item cards and item details.

## Interactive Map

FindIt uses Leaflet and React Leaflet to provide interactive maps.

- Users can select an item's location directly on the map.
- The selected location is stored as latitude and longitude coordinates.
- Users can also enter a readable location name.
- Reported item locations are displayed on interactive maps.

## Future Enhancements

- **Advanced Search and Filters:** Allow users to search and filter items by keywords, category, type, date, and location.
- **Potential Item Matching:** Suggest possible matches between lost and found items based on their descriptions, categories, and locations.
- **In-App Messaging:** Allow users to communicate directly with each other through the platform.
- **Notifications:** Notify users when they receive new claim requests or when their claim status changes.
- **Email Notifications:** Send email updates when claim requests are accepted or rejected.

## Credits

- [React](https://react.dev/) – Frontend library.
- [Vite](https://vite.dev/) – Development server and build tool.
- [React Router](https://reactrouter.com/) – Application routing.
- [Axios](https://axios-http.com/) – HTTP requests to the backend API.
- [Leaflet](https://leafletjs.com/) – Interactive maps.
- [React Leaflet](https://react-leaflet.js.org/) – React components for Leaflet maps.
- [Multer](https://www.npmjs.com/package/multer) – Backend middleware for handling image uploads.
- [ChatGPT](https://chatgpt.com/) – Assistance with UI styling, CSS improvements, and documentation.