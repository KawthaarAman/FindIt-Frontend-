import { Route, Routes } from "react-router"

import Navbar from "./components/Navbar"
import ProtectedRoute from "./components/ProtectedRoute"

import Homepage from "./pages/Homepage"
import Dashboard from "./pages/Dashboard"

import SignupPage from "./pages/auth/SignupPage"
import SignInPage from "./pages/auth/SigninPage"

import AllItems from "./pages/items/AllItems"
import ItemDetails from "./pages/items/ItemDetails"
import AddItem from "./pages/items/AddItem"
import MyItems from "./pages/items/MyItems"
import EditItem from "./pages/items/EditItem"

import SubmitClaim from "./pages/claims/SubmitClaim"
import MyClaims from "./pages/claims/MyClaims"
import ManageClaims from "./pages/claims/ManageClaims"

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />

        <Route path="/items" element={<AllItems />} />
        <Route path="/items/:itemId" element={<ItemDetails />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>

        <Route path="/items/new" element={<ProtectedRoute><AddItem /></ProtectedRoute>}/>

        <Route path="/my-items" element={<ProtectedRoute><MyItems /></ProtectedRoute>}/>
        
        <Route path="/items/:itemId/edit" element={ <ProtectedRoute> <EditItem /></ProtectedRoute>}/>

        <Route path="/items/:itemId/claim" element={<ProtectedRoute><SubmitClaim /></ProtectedRoute>}/>

        <Route path="/my-claims" element={<ProtectedRoute><MyClaims /></ProtectedRoute>}/>

        <Route path="/manage-claims" element={<ProtectedRoute><ManageClaims /></ProtectedRoute>}/>
      </Routes>
    </div>
  )
}

export default App