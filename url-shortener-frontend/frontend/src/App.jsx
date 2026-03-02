import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Shortener from "./pages/Shortener"
import ApiDocs from "./pages/ApiDocs"
import Features from "./pages/Features"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shortener" element={<Shortener />} />
      <Route path="/api" element={<ApiDocs />} />
      <Route path="/features" element={<Features />} />
    </Routes>
  )
}

export default App
