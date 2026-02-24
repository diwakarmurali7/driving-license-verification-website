import { Shield } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-gov-blue-dark text-blue-200">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Shield className="h-5 w-5 text-gov-saffron" />
              <span className="text-sm font-bold text-white">
                DL Verification Portal
              </span>
            </div>
            <p className="text-xs leading-relaxed text-blue-300">
              Official portal for verification of driving licenses issued under
              the Motor Vehicles Act, 1988.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gov-saffron">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="/verify" className="transition-colors hover:text-white">
                  Verify License
                </a>
              </li>
              <li>
                <a href="/login" className="transition-colors hover:text-white">
                  Admin Portal
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gov-saffron">
              Disclaimer
            </h3>
            <p className="text-xs leading-relaxed text-blue-300">
              This portal is for demonstration purposes. The data shown does not
              represent actual government records.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-blue-800 pt-4 text-center text-xs text-blue-400">
          <p>
            {'Designed & Developed for Driving License Verification | \u00A9 '}
            {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
