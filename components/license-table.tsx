"use client"

import { StatusBadge } from "@/components/status-badge"
import Link from "next/link"
import { Pencil, Trash2, Loader2 } from "lucide-react"
import { useState } from "react"

interface License {
  id: number
  dl_number: string
  holder_name: string
  date_of_birth: string
  status: string
  state: string
  expiry_date: string
}

interface Props {
  licenses: License[]
  onDelete: (id: number) => void
  deleting: number | null
}

export function LicenseTable({ licenses, onDelete, deleting }: Props) {
  const [confirmId, setConfirmId] = useState<number | null>(null)

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-secondary/50">
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              DL Number
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Holder Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              State
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Expiry
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Status
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {licenses.map((lic) => (
            <tr key={lic.id} className="hover:bg-secondary/30">
              <td className="px-4 py-3 font-mono font-medium text-card-foreground">
                {lic.dl_number}
              </td>
              <td className="px-4 py-3 text-card-foreground">
                {lic.holder_name}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {lic.state}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {new Date(lic.expiry_date).toLocaleDateString("en-IN")}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={lic.status} />
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/dashboard/licenses/${lic.id}/edit`}
                    className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                    aria-label={`Edit ${lic.dl_number}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                  {confirmId === lic.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          onDelete(lic.id)
                          setConfirmId(null)
                        }}
                        disabled={deleting === lic.id}
                        className="rounded-md bg-destructive px-2 py-1 text-xs font-medium text-white hover:bg-destructive/90 disabled:opacity-60"
                      >
                        {deleting === lic.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          "Yes"
                        )}
                      </button>
                      <button
                        onClick={() => setConfirmId(null)}
                        className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground hover:bg-secondary/80"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmId(lic.id)}
                      className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-red-50 hover:text-destructive"
                      aria-label={`Delete ${lic.dl_number}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {licenses.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No licenses found
        </p>
      )}
    </div>
  )
}
