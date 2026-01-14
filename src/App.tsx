import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Event from './pages/Event'
import ReportList from './pages/ReportList'
import Login from './pages/Login'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<ReportList />} />
          <Route path="/event" element={<Event />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
