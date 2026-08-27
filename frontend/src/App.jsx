import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import AdminOnly from './components/AdminOnly'
import AdminLayout from './components/AdminLayout'
import PublicLayout from './components/PublicLayout'
import Home from './pages/Home'
import Apply from './pages/Apply'
import Login from './pages/Login'
import AllApplications from './pages/admin/AllApplications'
import PendingContact from './pages/admin/PendingContact'
import FollowingUp from './pages/admin/FollowingUp'
import CompletedList from './pages/admin/CompletedList'
import NotAccepted from './pages/admin/NotAccepted'
import ApplicationDetail from './pages/admin/ApplicationDetail'
import Finance from './pages/admin/Finance'
import StaffProgress from './pages/admin/StaffProgress'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/login" element={<Login />} />
          </Route>

          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route path="applications" element={<AllApplications />} />
            <Route path="applications/pending" element={<PendingContact />} />
            <Route path="applications/following" element={<FollowingUp />} />
            <Route path="applications/completed" element={<CompletedList />} />
            <Route path="applications/not-accepted" element={<NotAccepted />} />
            <Route path="applications/:id" element={<ApplicationDetail />} />
            <Route path="finance" element={<AdminOnly><Finance /></AdminOnly>} />
            <Route path="staff-progress" element={<AdminOnly><StaffProgress /></AdminOnly>} />
          </Route>

          <Route path="*" element={<h1>404 找不到頁面</h1>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
