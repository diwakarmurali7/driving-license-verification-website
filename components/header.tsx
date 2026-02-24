import Link from "next/link"
import { Shield, Menu } from "lucide-react"

export function Header() {
  return (
    <header>
      {/* Top saffron strip */}
      <div className="h-1.5 bg-gov-saffron" />

      {/* Main header */}
      <div className="bg-gov-blue-dark text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gov-saffron bg-gov-blue">
              <Shield className="h-7 w-7 text-gov-saffron" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-gov-saffron">
                Government of India
              </p>
              <h1 className="text-lg font-bold leading-tight tracking-tight text-white">
                Driving License Verification Portal
              </h1>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className="text-sm font-medium text-blue-200 transition-colors hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/verify"
              className="text-sm font-medium text-blue-200 transition-colors hover:text-white"
            >
              Verify License
            </Link>
            <Link
              href="/login"
              className="rounded-md border border-gov-saffron bg-transparent px-4 py-2 text-sm font-medium text-gov-saffron transition-colors hover:bg-gov-saffron hover:text-gov-blue-dark"
            >
              Admin Login
            </Link>
          </nav>

          <button className="text-white md:hidden" aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Bottom green strip */}
      <div className="h-1.5 bg-gov-green" />
    </header>
  )
}
