"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, Loader2, CreditCard, User } from "lucide-react"
import { cn } from "@/lib/utils"

type SearchTab = "dl_number" | "name_dob"

export function VerifyForm() {
  const router = useRouter()
  const [tab, setTab] = useState<SearchTab>("dl_number")
  const [dlNumber, setDlNumber] = useState("")
  const [name, setName] = useState("")
  const [dob, setDob] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      let url = "/api/verify?"
      if (tab === "dl_number") {
        if (!dlNumber.trim()) {
          setError("Please enter a DL number")
          setLoading(false)
          return
        }
        url += `type=dl_number&dl_number=${encodeURIComponent(dlNumber.trim())}`
      } else {
        if (!name.trim() || !dob) {
          setError("Please enter both name and date of birth")
          setLoading(false)
          return
        }
        url += `type=name_dob&name=${encodeURIComponent(name.trim())}&dob=${encodeURIComponent(dob)}`
      }

      const res = await fetch(url)
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Search failed")
        return
      }

      if (data.results && data.results.length > 0) {
        if (data.results.length === 1) {
          router.push(`/verify/${encodeURIComponent(data.results[0].dl_number)}`)
        } else {
          // Multiple results - navigate to first for simplicity
          router.push(`/verify/${encodeURIComponent(data.results[0].dl_number)}`)
        }
      } else {
        setError("No driving license found matching the provided details. Please check and try again.")
      }
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card shadow-sm">
      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => { setTab("dl_number"); setError("") }}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium transition-colors",
            tab === "dl_number"
              ? "border-b-2 border-primary bg-primary/5 text-primary"
              : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
          )}
        >
          <CreditCard className="h-4 w-4" />
          Search by DL Number
        </button>
        <button
          onClick={() => { setTab("name_dob"); setError("") }}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium transition-colors",
            tab === "name_dob"
              ? "border-b-2 border-primary bg-primary/5 text-primary"
              : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
          )}
        >
          <User className="h-4 w-4" />
          Search by Name & DOB
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSearch} className="p-6">
        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {tab === "dl_number" ? (
          <div>
            <label
              htmlFor="dlNumber"
              className="mb-1.5 block text-sm font-medium text-card-foreground"
            >
              Driving License Number
            </label>
            <input
              id="dlNumber"
              type="text"
              value={dlNumber}
              onChange={(e) => setDlNumber(e.target.value.toUpperCase())}
              placeholder="e.g., DL-1420110012345"
              className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Enter the complete DL number as printed on the license
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label
                htmlFor="holderName"
                className="mb-1.5 block text-sm font-medium text-card-foreground"
              >
                License Holder Name
              </label>
              <input
                id="holderName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Rajesh Kumar Sharma"
                className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <div>
              <label
                htmlFor="dob"
                className="mb-1.5 block text-sm font-medium text-card-foreground"
              >
                Date of Birth
              </label>
              <input
                id="dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Searching...
            </>
          ) : (
            <>
              <Search className="h-4 w-4" />
              Search & Verify
            </>
          )}
        </button>
      </form>
    </div>
  )
}
