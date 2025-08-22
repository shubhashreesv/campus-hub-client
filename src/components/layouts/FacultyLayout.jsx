import { useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { CalendarDays, Bell, Home, Menu, X, Building2 } from 'lucide-react'

const navItems = [
  { to: '/faculty/book', label: 'Book Venue', icon: Building2 },
  { to: '/faculty/calendar', label: 'Calendar View', icon: CalendarDays },
  { to: '/faculty/notifications', label: 'Notifications', icon: Bell },
]

export default function FacultyLayout() {
  const [open, setOpen] = useState(true)

  return (
    <div className="h-full flex bg-gray-50">
      {/* Sidebar */}
      <aside
        className={
          `fixed z-30 inset-y-0 left-0 transform ${open ? 'translate-x-0' : '-translate-x-full'} ` +
          'w-64 bg-blue-800 text-white shadow-lg md:translate-x-0 md:static md:inset-auto'
        }
      >
        <div className="flex items-center gap-2 px-4 h-16 border-b border-blue-700/50">
          <Home className="w-5 h-5" />
          <span className="font-semibold">Faculty Dashboard</span>
        </div>
        <nav className="p-3 space-y-2">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-full text-sm font-medium ` +
                (isActive
                  ? 'bg-blue-600/40'
                  : 'hover:bg-blue-700/40')
              }
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main area */}
      <div className="flex-1 min-w-0 md:ml-64">
        {/* Navbar */}
        <header className="sticky top-0 z-20 bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4">
          <button
            className="md:hidden p-2 rounded-md text-blue-700 hover:bg-blue-50"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle sidebar"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-700">KEC Campus Hub</span>
          </div>
          <button className="relative p-2 rounded-md text-blue-700 hover:bg-blue-50">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center">3</span>
          </button>
        </header>

        {/* Content */}
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
