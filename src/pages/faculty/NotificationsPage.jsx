import { CheckCircle2, XCircle, Clock } from 'lucide-react'

const statusMap = {
  approved: {
    icon: CheckCircle2,
    border: 'border-blue-300',
    accent: 'text-green-600',
  },
  rejected: {
    icon: XCircle,
    border: 'border-gray-300',
    accent: 'text-red-600',
  },
  pending: {
    icon: Clock,
    border: 'border-blue-200',
    accent: 'text-yellow-600',
  },
}

export default function NotificationsPage({ items = [] }) {
  return (
    <div className="space-y-3">
      {items.map((n) => {
        const cfg = statusMap[n.status] || statusMap.pending
        const Icon = cfg.icon
        return (
          <div key={n.id} className={`card p-4 border ${cfg.border}`}>
            <div className="flex items-start gap-3">
              <Icon className={`w-5 h-5 mt-0.5 ${cfg.accent}`} />
              <div>
                <div className="font-semibold text-slate-800">{n.title}</div>
                <div className="text-sm text-slate-600">{n.message}</div>
                <div className="text-xs text-slate-400 mt-1">{n.date}</div>
              </div>
            </div>
          </div>
        )
      })}
      {items.length === 0 && (
        <div className="text-sm text-slate-500">No notifications</div>
      )}
    </div>
  )
}