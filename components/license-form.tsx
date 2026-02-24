"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Save } from "lucide-react"

interface LicenseData {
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

interface Props {
  initialData?: LicenseData
  licenseId?: number
}

const emptyForm: LicenseData = {
  dl_number: "",
  holder_name: "",
  father_name: "",
  date_of_birth: "",
  address: "",
  issue_date: "",
  expiry_date: "",
  blood_group: "",
  vehicle_classes: "",
  status: "active",
  issuing_authority: "",
  state: "",
}

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal",
]

export function LicenseForm({ initialData, licenseId }: Props) {
  const router = useRouter()
  const [form, setForm] = useState<LicenseData>(initialData || emptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const isEdit = !!licenseId

  function updateField(field: keyof LicenseData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const url = isEdit
        ? `/api/admin/licenses/${licenseId}`
        : "/api/admin/licenses"
      const method = isEdit ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Failed to save license")
        return
      }

      router.push("/dashboard/licenses")
      router.refresh()
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* DL Number & Status */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            DL Number <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.dl_number}
            onChange={(e) => updateField("dl_number", e.target.value.toUpperCase())}
            placeholder="e.g., DL-1420110012345"
            required
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Status
          </label>
          <select
            value={form.status}
            onChange={(e) => updateField("status", e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          >
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="suspended">Suspended</option>
            <option value="revoked">Revoked</option>
          </select>
        </div>
      </div>

      {/* Holder Name & Father Name */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Holder Name <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.holder_name}
            onChange={(e) => updateField("holder_name", e.target.value)}
            placeholder="Full name"
            required
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            {"Father's Name"}
          </label>
          <input
            type="text"
            value={form.father_name}
            onChange={(e) => updateField("father_name", e.target.value)}
            placeholder="Father's name"
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
      </div>

      {/* DOB & Blood Group */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Date of Birth <span className="text-destructive">*</span>
          </label>
          <input
            type="date"
            value={form.date_of_birth}
            onChange={(e) => updateField("date_of_birth", e.target.value)}
            required
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Blood Group
          </label>
          <select
            value={form.blood_group}
            onChange={(e) => updateField("blood_group", e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          >
            <option value="">Select</option>
            {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Issue & Expiry Date */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Issue Date <span className="text-destructive">*</span>
          </label>
          <input
            type="date"
            value={form.issue_date}
            onChange={(e) => updateField("issue_date", e.target.value)}
            required
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Expiry Date <span className="text-destructive">*</span>
          </label>
          <input
            type="date"
            value={form.expiry_date}
            onChange={(e) => updateField("expiry_date", e.target.value)}
            required
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
      </div>

      {/* Vehicle Classes & State */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Vehicle Classes
          </label>
          <input
            type="text"
            value={form.vehicle_classes}
            onChange={(e) => updateField("vehicle_classes", e.target.value)}
            placeholder="e.g., LMV,MCWG"
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            State
          </label>
          <select
            value={form.state}
            onChange={(e) => updateField("state", e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          >
            <option value="">Select State</option>
            {indianStates.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Issuing Authority */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground">
          Issuing Authority
        </label>
        <input
          type="text"
          value={form.issuing_authority}
          onChange={(e) => updateField("issuing_authority", e.target.value)}
          placeholder="e.g., RTO Central Delhi"
          className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
        />
      </div>

      {/* Address */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground">
          Address
        </label>
        <textarea
          value={form.address}
          onChange={(e) => updateField("address", e.target.value)}
          rows={3}
          placeholder="Full address"
          className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
        />
      </div>

      <div className="flex items-center gap-3 border-t border-border pt-6">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              {isEdit ? "Update License" : "Create License"}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-md border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
