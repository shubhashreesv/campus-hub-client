import CalendarView from '../../components/CalendarView'
import bookings from '../../components/data/bookings.json'

export default function CalendarPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Venue Calendar</h1>
      <CalendarView bookings={bookings} />
    </div>
  )
}