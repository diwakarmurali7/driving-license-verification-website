import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VerifyResultCard } from "@/components/verify-result-card"
import { getDb } from "@/lib/db"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ShieldCheck, AlertTriangle } from "lucide-react"

export default async function VerifyResultPage({
  params,
}: {
  params: Promise<{ dlNumber: string }>
}) {
  const { dlNumber } = await params
  const sql = getDb()

  const results = await sql`
    SELECT dl_number, holder_name, father_name, date_of_birth, address,
           issue_date, expiry_date, blood_group, vehicle_classes, status,
           issuing_authority, state
    FROM driving_licenses
    WHERE dl_number = ${decodeURIComponent(dlNumber)}
  `

  if (results.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center px-4 py-16">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <h1 className="mb-2 text-xl font-bold text-foreground">
              License Not Found
            </h1>
            <p className="mb-6 text-sm text-muted-foreground">
              No driving license record found for: {decodeURIComponent(dlNumber)}
            </p>
            <Link
              href="/verify"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <ArrowLeft className="h-4 w-4" />
              Try Another Search
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const license = results[0]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Page header */}
        <div className="border-b border-border bg-card">
          <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Verification Result
              </h1>
              <p className="text-sm text-muted-foreground">
                Driving License: {license.dl_number}
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 py-8">
          <Link
            href="/verify"
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Search
          </Link>

          <VerifyResultCard
            license={{
              dl_number: String(license.dl_number),
              holder_name: String(license.holder_name),
              father_name: String(license.father_name || ""),
              date_of_birth: String(license.date_of_birth),
              address: String(license.address || ""),
              issue_date: String(license.issue_date),
              expiry_date: String(license.expiry_date),
              blood_group: String(license.blood_group || ""),
              vehicle_classes: String(license.vehicle_classes || ""),
              status: String(license.status),
              issuing_authority: String(license.issuing_authority || ""),
              state: String(license.state || ""),
            }}
          />

          <p className="mt-6 text-center text-xs text-muted-foreground">
            This is a computer-generated verification result. For official
            purposes, please download the PDF report.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
