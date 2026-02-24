import { NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const sql = getDb()
    const results = await sql`SELECT * FROM driving_licenses WHERE id = ${parseInt(id)}`

    if (results.length === 0) {
      return NextResponse.json({ error: "License not found" }, { status: 404 })
    }

    return NextResponse.json({ license: results[0] })
  } catch (error) {
    console.error("Get license error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const sql = getDb()

    const {
      dl_number, holder_name, father_name, date_of_birth,
      address, issue_date, expiry_date, blood_group,
      vehicle_classes, status, issuing_authority, state,
    } = body

    const result = await sql`
      UPDATE driving_licenses SET
        dl_number = ${dl_number},
        holder_name = ${holder_name},
        father_name = ${father_name || null},
        date_of_birth = ${date_of_birth},
        address = ${address || null},
        issue_date = ${issue_date},
        expiry_date = ${expiry_date},
        blood_group = ${blood_group || null},
        vehicle_classes = ${vehicle_classes || null},
        status = ${status || 'active'},
        issuing_authority = ${issuing_authority || null},
        state = ${state || null},
        updated_at = NOW()
      WHERE id = ${parseInt(id)}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "License not found" }, { status: 404 })
    }

    return NextResponse.json({ license: result[0] })
  } catch (error) {
    console.error("Update license error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const sql = getDb()

    const result = await sql`
      DELETE FROM driving_licenses WHERE id = ${parseInt(id)} RETURNING id
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "License not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete license error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
