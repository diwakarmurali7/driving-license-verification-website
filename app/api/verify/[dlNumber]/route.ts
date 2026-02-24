import { NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ dlNumber: string }> }
) {
  try {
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
      return NextResponse.json({ error: "License not found" }, { status: 404 })
    }

    return NextResponse.json({ license: results[0] })
  } catch (error) {
    console.error("DL detail error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
