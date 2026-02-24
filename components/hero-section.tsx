import Link from "next/link"
import { Search, ShieldCheck, FileText, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section className="bg-gov-blue-dark relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 text-center md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-700 bg-blue-900/50 px-4 py-1.5 text-xs font-medium text-blue-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Official Government Verification Service
          </div>

          <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white text-balance md:text-5xl">
            Verify Any Driving License
            <br />
            <span className="text-gov-saffron">Instantly & Securely</span>
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-blue-200 text-pretty">
            Search and verify driving license records across all Indian states.
            Check license validity, status, and holder information in real-time.
          </p>

          <Link
            href="/verify"
            className="inline-flex items-center gap-2 rounded-md bg-gov-saffron px-8 py-3.5 text-sm font-bold text-gov-blue-dark transition-colors hover:bg-amber-400"
          >
            <Search className="h-4 w-4" />
            Verify a License Now
          </Link>
        </div>

        {/* Feature highlights */}
        <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-3">
          {[
            {
              icon: Search,
              title: "Instant Search",
              desc: "Search by DL Number or holder name and date of birth",
            },
            {
              icon: FileText,
              title: "Detailed Reports",
              desc: "Download PDF verification reports for official records",
            },
            {
              icon: Clock,
              title: "Real-Time Status",
              desc: "Check active, expired, suspended or revoked status",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-blue-800 bg-blue-900/30 p-5 text-left"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gov-saffron/10">
                <item.icon className="h-5 w-5 text-gov-saffron" />
              </div>
              <h3 className="mb-1 text-sm font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-blue-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
