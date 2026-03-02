import { Routes, Route, Navigate } from "react-router-dom"
import Home from "./pages/Home"
import Shortener from "./pages/Shortener"
import ApiDocs from "./pages/ApiDocs"
import Features from "./pages/Features"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Demo from "./pages/Demo"
import { AuthProvider, useAuth } from "./context/AuthContext"

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" />
  return children
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shortener" element={<ProtectedRoute><Shortener /></ProtectedRoute>} />
        <Route path="/api" element={<ApiDocs />} />
        <Route path="/features" element={<Features />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/demo" element={<Demo />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
