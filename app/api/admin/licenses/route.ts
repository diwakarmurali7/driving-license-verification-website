import { NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const sql = getDb()
    const { searchParams } = request.nextUrl
    const search = searchParams.get("search") || ""
    const status = searchParams.get("status") || ""
    const page = parseInt(searchParams.get("page") || "1")
    const limit = 15
    const offset = (page - 1) * limit

    let results
    let countResult

    if (search && status) {
      results = await sql`
        SELECT * FROM driving_licenses
        WHERE (dl_number ILIKE ${'%' + search + '%'} OR holder_name ILIKE ${'%' + search + '%'})
          AND status = ${status}
        ORDER BY created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
      countResult = await sql`
        SELECT COUNT(*)::int as count FROM driving_licenses
        WHERE (dl_number ILIKE ${'%' + search + '%'} OR holder_name ILIKE ${'%' + search + '%'})
          AND status = ${status}
      `
    } else if (search) {
      results = await sql`
        SELECT * FROM driving_licenses
        WHERE dl_number ILIKE ${'%' + search + '%'} OR holder_name ILIKE ${'%' + search + '%'}
        ORDER BY created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
      countResult = await sql`
        SELECT COUNT(*)::int as count FROM driving_licenses
        WHERE dl_number ILIKE ${'%' + search + '%'} OR holder_name ILIKE ${'%' + search + '%'}
      `
    } else if (status) {
      results = await sql`
        SELECT * FROM driving_licenses
        WHERE status = ${status}
        ORDER BY created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
      countResult = await sql`
        SELECT COUNT(*)::int as count FROM driving_licenses WHERE status = ${status}
      `
    } else {
      results = await sql`
        SELECT * FROM driving_licenses
        ORDER BY created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
      countResult = await sql`
        SELECT COUNT(*)::int as count FROM driving_licenses
      `
    }

    return NextResponse.json({
      licenses: results,
      total: countResult[0].count,
      page,
      totalPages: Math.ceil(countResult[0].count / limit),
    })
  } catch (error) {
    console.error("Licenses list error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const sql = getDb()

    const {
      dl_number, holder_name, father_name, date_of_birth,
      address, issue_date, expiry_date, blood_group,
      vehicle_classes, status, issuing_authority, state,
    } = body

    if (!dl_number || !holder_name || !date_of_birth || !issue_date || !expiry_date) {
      return NextResponse.json({ error: "Required fields missing" }, { status: 400 })
    }

    const result = await sql`
      INSERT INTO driving_licenses 
        (dl_number, holder_name, father_name, date_of_birth, address,
         issue_date, expiry_date, blood_group, vehicle_classes, status,
         issuing_authority, state)
      VALUES 
        (${dl_number}, ${holder_name}, ${father_name || null}, ${date_of_birth},
         ${address || null}, ${issue_date}, ${expiry_date}, ${blood_group || null},
         ${vehicle_classes || null}, ${status || 'active'}, ${issuing_authority || null},
         ${state || null})
      RETURNING *
    `

    return NextResponse.json({ license: result[0] }, { status: 201 })
  } catch (error: unknown) {
    const dbError = error as { code?: string }
    if (dbError.code === "23505") {
      return NextResponse.json({ error: "A license with this DL number already exists" }, { status: 409 })
    }
    console.error("Create license error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
