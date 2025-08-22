export default function VenueCard({ hall, selected, onSelect }) {
    return (
      <button
        onClick={() => onSelect(hall)}
        className={
          'w-full text-left card p-4 border ' +
          (selected?.id === hall.id ? 'border-blue-600 ring-2 ring-blue-200' : 'border-slate-200 hover:border-blue-300')
        }
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-800">{hall.name}</h3>
            <p className="text-sm text-slate-500">{hall.location}</p>
          </div>
          <span className="text-xs px-2 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200">
            {hall.capacity} seats
          </span>
        </div>
      </button>
    )
  }