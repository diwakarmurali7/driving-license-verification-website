import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { getDb } from "@/lib/db"

async function getStats() {
  try {
    const sql = getDb()
    const result = await sql`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE status = 'active') as active,
        COUNT(*) FILTER (WHERE status = 'expired') as expired
      FROM driving_licenses
    `
    return result[0]
  } catch {
    return { total: 0, active: 0, expired: 0 }
  }
}

export default async function HomePage() {
  const stats = await getStats()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />

        {/* Stats bar */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-8 px-4 py-8 md:flex-row md:gap-16">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {String(stats.total)}
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Total Licenses
              </p>
            </div>
            <div className="hidden h-10 w-px bg-border md:block" />
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-600">
                {String(stats.active)}
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Active Licenses
              </p>
            </div>
            <div className="hidden h-10 w-px bg-border md:block" />
            <div className="text-center">
              <p className="text-3xl font-bold text-red-600">
                {String(stats.expired)}
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Expired Licenses
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="mb-2 text-center text-2xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="mb-10 text-center text-sm text-muted-foreground">
            Verify any driving license in three simple steps
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Enter Details",
                desc: "Provide the DL number, or the holder's name and date of birth.",
              },
              {
                step: "02",
                title: "Search Records",
                desc: "Our system searches the database and retrieves matching records instantly.",
              },
              {
                step: "03",
                title: "View & Download",
                desc: "Review the verification result and download a PDF report if needed.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {item.step}
                </div>
                <h3 className="mb-2 text-base font-semibold text-card-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
