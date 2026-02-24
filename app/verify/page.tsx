import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VerifyForm } from "@/components/verify-form"
import { ShieldCheck } from "lucide-react"

export default function VerifyPage() {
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
                Verify Driving License
              </h1>
              <p className="text-sm text-muted-foreground">
                Search by DL number or holder details to verify a driving license
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 py-8">
          <VerifyForm />

          {/* Info box */}
          <div className="mt-6 rounded-lg border border-border bg-secondary/30 p-5">
            <h3 className="mb-2 text-sm font-semibold text-foreground">
              Instructions
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
              <li>
                {'1. Enter the Driving License number exactly as printed (e.g., DL-1420110012345)'}
              </li>
              <li>
                {'2. Alternatively, search using the holder\'s full name and date of birth'}
              </li>
              <li>
                {'3. The search will return license details including validity status'}
              </li>
              <li>
                {'4. You can download a PDF verification report from the results page'}
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
