import { Routes, Route, Navigate } from 'react-router-dom'
import FacultyLayout from './components/layouts/FacultyLayout.jsx'
import BookVenue from './pages/faculty/BookVenue.jsx'
import CalendarPage from './pages/faculty/CalendarPage.jsx'
import NotificationsPage from './pages/faculty/NotificationsPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/faculty/book" replace />} />
      <Route path="/faculty" element={<FacultyLayout />}> 
        <Route path="book" element={<BookVenue />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route index element={<Navigate to="book" replace />} />
      </Route>
      <Route path="*" element={<div className="p-6">Not Found</div>} />
    </Routes>
  )
}

export default App