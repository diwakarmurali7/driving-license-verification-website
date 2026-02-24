"use client"

import useSWR from "swr"
import { StatsCards } from "@/components/stats-cards"
import { StatusBadge } from "@/components/status-badge"
import { Loader2 } from "lucide-react"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function DashboardPage() {
  const { data, error, isLoading } = useSWR("/api/admin/stats", fetcher, {
    refreshInterval: 30000,
  })

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-sm text-destructive">Failed to load dashboard data</p>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground">
          Real-time statistics and recent activity
        </p>
      </div>

      <StatsCards data={data} />

      {/* Recent verifications */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Recent Verifications
        </h2>
        <div className="rounded-lg border border-border bg-card">
          {data.recentVerifications && data.recentVerifications.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      DL Number
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Search Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Result
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Date/Time
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.recentVerifications.map(
                    (v: {
                      id: number
                      dl_number: string
                      search_type: string
                      result_found: boolean
                      created_at: string
                    }) => (
                      <tr key={v.id} className="hover:bg-secondary/30">
                        <td className="px-4 py-3 font-mono text-card-foreground">
                          {v.dl_number || "N/A"}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {v.search_type === "dl_number"
                            ? "By DL Number"
                            : "By Name & DOB"}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge
                            status={v.result_found ? "active" : "expired"}
                          />
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {new Date(v.created_at).toLocaleString("en-IN")}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">
              No verifications yet
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
