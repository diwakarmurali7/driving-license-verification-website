import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET() {
  try {
    const sql = getDb()

    const [licenseStats] = await sql`
      SELECT 
        COUNT(*)::int as total,
        COUNT(*) FILTER (WHERE status = 'active')::int as active,
        COUNT(*) FILTER (WHERE status = 'expired')::int as expired,
        COUNT(*) FILTER (WHERE status = 'suspended')::int as suspended,
        COUNT(*) FILTER (WHERE status = 'revoked')::int as revoked
      FROM driving_licenses
    `

    const [verificationStats] = await sql`
      SELECT
        COUNT(*)::int as total_verifications,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE)::int as today,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '7 days')::int as this_week
      FROM verification_history
    `

    const recentVerifications = await sql`
      SELECT id, dl_number, search_type, result_found, created_at
      FROM verification_history
      ORDER BY created_at DESC
      LIMIT 5
    `

    return NextResponse.json({
      licenses: licenseStats,
      verifications: verificationStats,
      recentVerifications,
    })
  } catch (error) {
    console.error("Stats error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
