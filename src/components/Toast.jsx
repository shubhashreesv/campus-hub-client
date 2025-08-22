import { useEffect } from 'react'

export default function Toast({ show, message, onClose, duration = 2500 }) {
  useEffect(() => {
    if (!show) return
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [show, duration, onClose])

  if (!show) return null
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md">
        {message}
      </div>
    </div>
  )
}