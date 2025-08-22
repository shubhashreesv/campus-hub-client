export default function Modal({ open, onClose, title, children }) {
    if (!open) return null
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40" onClick={onClose} />
        <div className="relative z-10 w-full max-w-md card p-4 border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-800">{title}</h3>
            <button
              className="px-2 py-1 text-slate-500 hover:text-slate-700"
              onClick={onClose}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          {children}
        </div>
      </div>
    )
  }