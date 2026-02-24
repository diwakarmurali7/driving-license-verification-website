import { NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const sql = getDb()
    const { searchParams } = request.nextUrl
    const page = parseInt(searchParams.get("page") || "1")
    const limit = 20
    const offset = (page - 1) * limit

    const results = await sql`
      SELECT vh.id, vh.dl_number, vh.search_type, vh.search_query,
             vh.result_found, vh.ip_address, vh.created_at
      FROM verification_history vh
      ORDER BY vh.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `

    const countResult = await sql`
      SELECT COUNT(*)::int as count FROM verification_history
    `

    return NextResponse.json({
      history: results,
      total: countResult[0].count,
      page,
      totalPages: Math.ceil(countResult[0].count / limit),
    })
  } catch (error) {
    console.error("History error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
