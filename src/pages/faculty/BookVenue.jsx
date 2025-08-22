import { useState } from 'react'
import VenueCard from '../../components/VenueCard'
import BookingForm from '../../components/BookingForm'
import halls from '../../components/data/halls.json'

export default function BookVenue() {
  const [selectedVenue, setSelectedVenue] = useState(null)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Available Venues</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {halls.map((hall) => (
            <VenueCard
              key={hall.id}
              hall={hall}
              selected={selectedVenue}
              onSelect={setSelectedVenue}
            />
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4">Booking Form</h2>
        <BookingForm venues={halls} selectedVenue={selectedVenue} />
      </div>
    </div>
  )
}