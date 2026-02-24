"use client"

import { CreditCard, CheckCircle, XCircle, AlertTriangle, Eye, Calendar } from "lucide-react"

interface StatsData {
  licenses: {
    total: number
    active: number
    expired: number
    suspended: number
    revoked: number
  }
  verifications: {
    total_verifications: number
    today: number
    this_week: number
  }
}

export function StatsCards({ data }: { data: StatsData }) {
  const cards = [
    {
      label: "Total Licenses",
      value: data.licenses.total,
      icon: CreditCard,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Active",
      value: data.licenses.active,
      icon: CheckCircle,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Expired",
      value: data.licenses.expired,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      label: "Suspended / Revoked",
      value: data.licenses.suspended + data.licenses.revoked,
      icon: AlertTriangle,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Verifications Today",
      value: data.verifications.today,
      icon: Eye,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "This Week",
      value: data.verifications.this_week,
      icon: Calendar,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-lg border border-border bg-card p-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {card.label}
              </p>
              <p className="mt-1 text-2xl font-bold text-card-foreground">
                {card.value}
              </p>
            </div>
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.bg}`}>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
