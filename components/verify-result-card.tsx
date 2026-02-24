"use client"

import { StatusBadge } from "@/components/status-badge"
import { Download, Loader2 } from "lucide-react"
import { useState } from "react"

interface License {
  dl_number: string
  holder_name: string
  father_name: string
  date_of_birth: string
  address: string
  issue_date: string
  expiry_date: string
  blood_group: string
  vehicle_classes: string
  status: string
  issuing_authority: string
  state: string
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export function VerifyResultCard({ license }: { license: License }) {
  const [downloading, setDownloading] = useState(false)

  async function handleDownloadPdf() {
    setDownloading(true)
    try {
      const res = await fetch(`/api/verify/${encodeURIComponent(license.dl_number)}/pdf`)
      if (!res.ok) throw new Error("PDF generation failed")
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `DL-Verification-${license.dl_number}.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch {
      alert("Failed to download PDF. Please try again.")
    } finally {
      setDownloading(false)
    }
  }

  const rows = [
    { label: "DL Number", value: license.dl_number },
    { label: "Holder Name", value: license.holder_name },
    { label: "Father's Name", value: license.father_name },
    { label: "Date of Birth", value: formatDate(license.date_of_birth) },
    { label: "Address", value: license.address },
    { label: "Issue Date", value: formatDate(license.issue_date) },
    { label: "Expiry Date", value: formatDate(license.expiry_date) },
    { label: "Blood Group", value: license.blood_group },
    { label: "Vehicle Classes", value: license.vehicle_classes },
    { label: "Issuing Authority", value: license.issuing_authority },
    { label: "State", value: license.state },
  ]

  return (
    <div className="rounded-lg border border-border bg-card shadow-sm">
      {/* Header with status */}
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Verification Result
          </p>
          <p className="mt-0.5 text-lg font-bold font-mono text-card-foreground">
            {license.dl_number}
          </p>
        </div>
        <StatusBadge status={license.status} />
      </div>

      {/* License details table */}
      <div className="divide-y divide-border">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-1 px-6 py-3 even:bg-secondary/30 sm:flex-row sm:items-center"
          >
            <span className="w-44 shrink-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {row.label}
            </span>
            <span className="text-sm text-card-foreground">
              {row.value || "N/A"}
            </span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between border-t border-border px-6 py-4">
        <p className="text-xs text-muted-foreground">
          Verified on {new Date().toLocaleDateString("en-IN")} at{" "}
          {new Date().toLocaleTimeString("en-IN")}
        </p>
        <button
          onClick={handleDownloadPdf}
          disabled={downloading}
          className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {downloading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Download PDF
            </>
          )}
        </button>
      </div>
    </div>
  )
}
