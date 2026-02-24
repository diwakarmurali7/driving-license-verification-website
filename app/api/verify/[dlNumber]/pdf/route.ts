import { NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db"
import { jsPDF } from "jspdf"

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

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

    const license = results[0]
    const doc = new jsPDF()

    // Header background
    doc.setFillColor(26, 54, 93) // gov-blue-dark
    doc.rect(0, 0, 210, 40, "F")

    // Header text
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(10)
    doc.text("GOVERNMENT OF INDIA", 105, 14, { align: "center" })
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Driving License Verification Report", 105, 24, { align: "center" })
    doc.setFontSize(9)
    doc.setFont("helvetica", "normal")
    doc.text(`Report Generated: ${new Date().toLocaleString("en-IN")}`, 105, 32, {
      align: "center",
    })

    // Saffron stripe
    doc.setFillColor(230, 160, 40)
    doc.rect(0, 40, 210, 2, "F")
    // Green stripe
    doc.setFillColor(60, 140, 60)
    doc.rect(0, 42, 210, 2, "F")

    // Status banner
    const statusColor: Record<string, [number, number, number]> = {
      active: [34, 139, 34],
      expired: [200, 50, 50],
      suspended: [218, 165, 32],
      revoked: [128, 128, 128],
    }
    const color = statusColor[license.status as string] || statusColor.active
    doc.setFillColor(...color)
    doc.roundedRect(15, 50, 180, 12, 2, 2, "F")
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text(`Status: ${(license.status as string).toUpperCase()}`, 105, 58, {
      align: "center",
    })

    // License details
    doc.setTextColor(50, 50, 50)
    doc.setFontSize(11)

    const details = [
      ["DL Number", license.dl_number],
      ["Holder Name", license.holder_name],
      ["Father's Name", license.father_name || "N/A"],
      ["Date of Birth", formatDate(license.date_of_birth as string)],
      ["Address", license.address || "N/A"],
      ["Issue Date", formatDate(license.issue_date as string)],
      ["Expiry Date", formatDate(license.expiry_date as string)],
      ["Blood Group", license.blood_group || "N/A"],
      ["Vehicle Classes", license.vehicle_classes || "N/A"],
      ["Issuing Authority", license.issuing_authority || "N/A"],
      ["State", license.state || "N/A"],
    ]

    let yPos = 74

    details.forEach(([label, value], i) => {
      // Alternate row background
      if (i % 2 === 0) {
        doc.setFillColor(240, 245, 255)
        doc.rect(15, yPos - 5, 180, 12, "F")
      }

      doc.setFont("helvetica", "bold")
      doc.setFontSize(9)
      doc.setTextColor(100, 100, 100)
      doc.text(String(label), 20, yPos + 2)

      doc.setFont("helvetica", "normal")
      doc.setFontSize(10)
      doc.setTextColor(30, 30, 30)

      // Wrap long text
      const valueStr = String(value)
      if (valueStr.length > 60) {
        const lines = doc.splitTextToSize(valueStr, 100)
        doc.text(lines, 80, yPos + 2)
        yPos += 6 * lines.length
      } else {
        doc.text(valueStr, 80, yPos + 2)
      }

      yPos += 12
    })

    // Separator
    yPos += 5
    doc.setDrawColor(200, 200, 200)
    doc.line(15, yPos, 195, yPos)

    // Footer disclaimer
    yPos += 10
    doc.setFontSize(8)
    doc.setTextColor(130, 130, 130)
    doc.setFont("helvetica", "italic")
    doc.text(
      "This is a computer-generated document from the DL Verification Portal.",
      105,
      yPos,
      { align: "center" }
    )
    doc.text(
      "For official purposes, please verify with the respective Regional Transport Office.",
      105,
      yPos + 5,
      { align: "center" }
    )
    doc.text(
      `Document ID: VER-${Date.now()}-${license.dl_number}`,
      105,
      yPos + 12,
      { align: "center" }
    )

    // Generate PDF buffer
    const pdfBuffer = doc.output("arraybuffer")

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="DL-Verification-${license.dl_number}.pdf"`,
      },
    })
  } catch (error) {
    console.error("PDF generation error:", error)
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    )
  }
}
