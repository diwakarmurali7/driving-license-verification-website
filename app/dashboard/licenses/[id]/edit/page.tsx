import { getDb } from "@/lib/db"
import { LicenseForm } from "@/components/license-form"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default async function EditLicensePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const sql = getDb()

  const results = await sql`
    SELECT * FROM driving_licenses WHERE id = ${parseInt(id)}
  `

  if (results.length === 0) {
    notFound()
  }

  const license = results[0]

  // Format dates for the form input
  const formData = {
    dl_number: license.dl_number as string,
    holder_name: license.holder_name as string,
    father_name: (license.father_name || "") as string,
    date_of_birth: (license.date_of_birth as string).split("T")[0],
    address: (license.address || "") as string,
    issue_date: (license.issue_date as string).split("T")[0],
    expiry_date: (license.expiry_date as string).split("T")[0],
    blood_group: (license.blood_group || "") as string,
    vehicle_classes: (license.vehicle_classes || "") as string,
    status: (license.status || "active") as string,
    issuing_authority: (license.issuing_authority || "") as string,
    state: (license.state || "") as string,
  }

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
        <h1 className="text-2xl font-bold text-foreground">Edit License</h1>
        <p className="text-sm text-muted-foreground">
          Editing: {license.dl_number}
        </p>
      </div>

      <div className="max-w-3xl rounded-lg border border-border bg-card p-6">
        <LicenseForm
          initialData={formData}
          licenseId={parseInt(id)}
        />
      </div>
    </div>
  )
}
