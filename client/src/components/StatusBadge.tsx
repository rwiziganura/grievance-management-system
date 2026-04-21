import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: 'Pending' | 'In Progress' | 'Resolved'
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusStyles = {
    Pending: 'bg-status-pending text-status-pending-foreground',
    'In Progress': 'bg-status-progress text-status-progress-foreground',
    Resolved: 'bg-status-resolved text-status-resolved-foreground',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
        statusStyles[status],
        className
      )}
    >
      {status}
    </span>
  )
}
