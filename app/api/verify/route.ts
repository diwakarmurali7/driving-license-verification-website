import { NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const type = searchParams.get("type")
    const sql = getDb()

    let results
    let searchQuery: string

    if (type === "dl_number") {
      const dlNumber = searchParams.get("dl_number")
      if (!dlNumber) {
        return NextResponse.json({ error: "DL number is required" }, { status: 400 })
      }
      searchQuery = JSON.stringify({ dl_number: dlNumber })
      results = await sql`
        SELECT dl_number, holder_name, father_name, date_of_birth, address,
               issue_date, expiry_date, blood_group, vehicle_classes, status,
               issuing_authority, state
        FROM driving_licenses
        WHERE dl_number ILIKE ${dlNumber}
      `
    } else if (type === "name_dob") {
      const name = searchParams.get("name")
      const dob = searchParams.get("dob")
      if (!name || !dob) {
        return NextResponse.json({ error: "Name and DOB are required" }, { status: 400 })
      }
      searchQuery = JSON.stringify({ name, dob })
      results = await sql`
        SELECT dl_number, holder_name, father_name, date_of_birth, address,
               issue_date, expiry_date, blood_group, vehicle_classes, status,
               issuing_authority, state
        FROM driving_licenses
        WHERE holder_name ILIKE ${'%' + name + '%'}
          AND date_of_birth = ${dob}
      `
    } else {
      return NextResponse.json({ error: "Invalid search type" }, { status: 400 })
    }

    // Log verification attempt
    try {
      const dlNum = results.length > 0 ? results[0].dl_number : (searchParams.get("dl_number") || "")
      await sql`
        INSERT INTO verification_history (dl_number, search_type, search_query, result_found, ip_address)
        VALUES (${dlNum}, ${type}, ${searchQuery}, ${results.length > 0}, ${request.headers.get("x-forwarded-for") || "unknown"})
      `
    } catch {
      // Don't fail the search if logging fails
    }

    return NextResponse.json({ results })
  } catch (error) {
    console.error("Verify error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
