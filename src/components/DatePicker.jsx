import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'

export default function DatePicker({ selected, onSelect }) {
  return (
    <div className="card p-3">
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={onSelect}
        className="rdp"
        styles={{
          caption: { color: '#1E40AF', fontWeight: 600 },
          day_selected: { backgroundColor: '#2563EB' },
          day: { borderRadius: 8 },
        }}
      />
    </div>
  )
}
