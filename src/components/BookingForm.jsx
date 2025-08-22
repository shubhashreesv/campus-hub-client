import { useState, useEffect } from 'react'

export default function BookingForm({ date, hall, slot, onSubmit, selectedVenue }) {
  const [purpose, setPurpose] = useState('')
  const [strength, setStrength] = useState('')

  useEffect(() => {
    if (selectedVenue) {
      setPurpose(selectedVenue.purpose || '')
      setStrength(selectedVenue.strength || '')
    }
  }, [selectedVenue])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!purpose || !strength) return
    onSubmit?.({ purpose, strength: Number(strength), date, hall, slot })
    setPurpose('')
    setStrength('')
  }

  return (
    <form onSubmit={handleSubmit} className="card p-4 space-y-3 border border-slate-200">
      <h3 className="font-semibold text-slate-800">Booking Details</h3>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm text-slate-600">Purpose</label>
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="e.g., Workshop, Seminar"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm text-slate-600">Strength</label>
          <input
            type="number"
            min={1}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Number of attendees"
            value={strength}
            onChange={(e) => setStrength(e.target.value)}
          />
        </div>
      </div>
      <div className="text-sm text-slate-500">
        <div>Date: <span className="font-medium text-slate-700">{date || '-'}</span></div>
        <div>Venue: <span className="font-medium text-slate-700">{hall?.name || '-'}</span></div>
        <div>Slot: <span className="font-medium text-slate-700">{slot || '-'}</span></div>
      </div>
      <button
        disabled={!date || !hall || !slot}
        className="w-full sm:w-auto px-4 py-2 rounded-md bg-blue-600 text-white disabled:opacity-50"
      >
        Submit Booking
      </button>
    </form>
  )
}