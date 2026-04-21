import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { AuthProvider } from './contexts/AuthContext'
import { AdminRoute, UserRoute, PublicRoute } from './components/ProtectedRoutes'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { SubmitComplaint } from './pages/SubmitComplaint'
import { Dashboard } from './pages/Dashboard'
import { AdminDashboard } from './pages/AdminDashboard'
import { ComplaintDetails } from './pages/ComplaintDetails'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-background">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicRoute><Home /></PublicRoute>} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            
            {/* Protected User Routes */}
            <Route path="/submit" element={<UserRoute><SubmitComplaint /></UserRoute>} />
            <Route path="/dashboard" element={<UserRoute><Dashboard /></UserRoute>} />
            
            {/* Protected Admin Routes */}
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            
            {/* Mixed Routes - accessible to both but content may vary */}
            <Route path="/complaints/:id" element={<UserRoute><ComplaintDetails /></UserRoute>} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}
