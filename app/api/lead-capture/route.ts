import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'

// Creates the table if it doesn't exist yet — safe to run on every cold start
async function ensureTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS leads (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      full_name   TEXT NOT NULL,
      work_email  TEXT NOT NULL,
      company_name TEXT NOT NULL,
      team_size   TEXT NOT NULL,
      message     TEXT,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: NextRequest) {
  try {
    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
    }

    const { fullName, workEmail, companyName, teamSize, message } =
      body as Record<string, string>

    // --- Server-side validation ---
    const fieldErrors: Record<string, string> = {}

    if (!fullName?.trim())       fieldErrors.fullName    = 'Full name is required'
    if (!workEmail?.trim())      fieldErrors.workEmail   = 'Work email is required'
    else if (!EMAIL_REGEX.test(workEmail.trim()))
                                 fieldErrors.workEmail   = 'Invalid email format'
    if (!companyName?.trim())    fieldErrors.companyName = 'Company name is required'
    if (!teamSize?.trim())       fieldErrors.teamSize    = 'Team size is required'

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: 'Validation failed', fieldErrors },
        { status: 400 }
      )
    }

    // --- Persist to PostgreSQL ---
    await ensureTable()

    await sql`
      INSERT INTO leads (full_name, work_email, company_name, team_size, message)
      VALUES (
        ${fullName.trim()},
        ${workEmail.trim().toLowerCase()},
        ${companyName.trim()},
        ${teamSize.trim()},
        ${message?.trim() ?? ''}
      )
    `

    console.log('[lead-capture] Stored lead for:', workEmail.trim().toLowerCase())

    return NextResponse.json(
      { success: true, message: 'Lead captured successfully' },
      { status: 201 }
    )
  } catch (error) {
    console.error('[lead-capture] Unexpected error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
