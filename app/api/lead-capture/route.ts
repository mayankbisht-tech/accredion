import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const { fullName, workEmail, companyName, teamSize, message } = body

    if (!fullName || !workEmail || !companyName || !teamSize) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(workEmail)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Log the lead (in production, this would go to a database)
    console.log('New lead capture:', {
      fullName,
      workEmail,
      companyName,
      teamSize,
      message,
      timestamp: new Date().toISOString(),
    })

    // Return success
    return NextResponse.json(
      {
        success: true,
        message: 'Lead captured successfully',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing lead capture:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
