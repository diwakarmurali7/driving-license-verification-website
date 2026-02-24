import { LicenseForm } from "@/components/license-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewLicensePage() {
  return (
    <div className="p-6 lg:p-8">
      <Link
        href="/dashboard/licenses"
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Licenses
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Add New License</h1>
        <p className="text-sm text-muted-foreground">
          Create a new driving license record
        </p>
      </div>

      <div className="max-w-3xl rounded-lg border border-border bg-card p-6">
        <LicenseForm />
      </div>
    </div>
  )
}
