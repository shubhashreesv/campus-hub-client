const DEFAULT_SLOTS = [
    { id: '09-11', label: '9–11' },
    { id: '11-13', label: '11–1' },
    { id: '14-16', label: '2–4' },
  ]
  
  export default function TimeSlotSelector({ booked = [], selected, onSelect, slots = DEFAULT_SLOTS }) {
    return (
      <div className="grid grid-cols-3 gap-2">
        {slots.map((s) => {
          const isBooked = booked.includes(s.id)
          const isSelected = selected === s.id
          return (
            <button
              key={s.id}
              disabled={isBooked}
              onClick={() => onSelect(isSelected ? null : s.id)}
              className={
                'px-3 py-2 rounded-full text-sm border ' +
                (isBooked
                  ? 'bg-gray-200 text-gray-400 border-gray-200 cursor-not-allowed'
                  : isSelected
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-blue-700 border-blue-300 hover:bg-blue-600 hover:text-white hover:border-blue-600')
              }
            >
              {s.label}
            </button>
          )
        })}
      </div>
    )
  }