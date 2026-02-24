import { cn } from "@/lib/utils"

const statusConfig: Record<string, { label: string; className: string }> = {
  active: {
    label: "Active",
    className: "bg-emerald-100 text-emerald-800 border-emerald-300",
  },
  expired: {
    label: "Expired",
    className: "bg-red-100 text-red-800 border-red-300",
  },
  suspended: {
    label: "Suspended",
    className: "bg-amber-100 text-amber-800 border-amber-300",
  },
  revoked: {
    label: "Revoked",
    className: "bg-gray-100 text-gray-800 border-gray-300",
  },
}

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || statusConfig.active
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide",
        config.className
      )}
    >
      {config.label}
    </span>
  )
}
