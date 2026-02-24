"use client"

import { useState } from "react"
import useSWR from "swr"
import { Loader2, ChevronLeft, ChevronRight, CheckCircle, XCircle } from "lucide-react"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function HistoryPage() {
  const [page, setPage] = useState(1)
  const { data, error, isLoading } = useSWR(
    `/api/admin/history?page=${page}`,
    fetcher
  )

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
        <p className="text-sm text-destructive">Failed to load history</p>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">
          Verification History
        </h1>
        <p className="text-sm text-muted-foreground">
          Log of all verification requests ({data.total} total)
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                DL Number
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Search Type
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Search Query
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Found
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                IP Address
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Date/Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.history.map(
              (item: {
                id: number
                dl_number: string
                search_type: string
                search_query: string
                result_found: boolean
                ip_address: string
                created_at: string
              }) => (
                <tr key={item.id} className="hover:bg-secondary/30">
                  <td className="px-4 py-3 text-muted-foreground">
                    #{item.id}
                  </td>
                  <td className="px-4 py-3 font-mono text-card-foreground">
                    {item.dl_number || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {item.search_type === "dl_number"
                      ? "By DL Number"
                      : "By Name & DOB"}
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-xs text-muted-foreground">
                    {item.search_query}
                  </td>
                  <td className="px-4 py-3">
                    {item.result_found ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600">
                        <CheckCircle className="h-3.5 w-3.5" />
                        Found
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-600">
                        <XCircle className="h-3.5 w-3.5" />
                        Not Found
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {item.ip_address}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(item.created_at).toLocaleString("en-IN")}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
        {data.history.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No verification history yet
          </p>
        )}
      </div>

      {/* Pagination */}
      {data.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Page {data.page} of {data.totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground disabled:opacity-40"
            >
              <ChevronLeft className="h-3 w-3" />
              Previous
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= data.totalPages}
              className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
