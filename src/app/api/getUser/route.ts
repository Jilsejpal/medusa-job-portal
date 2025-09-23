import { getUserFromToken } from '@/lib/data/account'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const { user, isError, message } = await getUserFromToken()

    if (isError) {
      return NextResponse.json({ error: message || 'Unknown error' }, { status: 500 })
    }

    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 },
    )
  }
}
