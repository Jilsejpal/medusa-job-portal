import { NextRequest, NextResponse } from 'next/server'
import { CollectionSlug, getPayload } from 'payload'
import config from '@payload-config'

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const payload = await getPayload({ config })

    const { docs } = await payload.find({
      collection: slug as CollectionSlug,
      limit: 10000000000,
    })

    return NextResponse.json({ docs })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 },
    )
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const payload = await getPayload({ config })
    const body = await req.json()
    const { where, limit = 10 } = body

    const { docs } = await payload.find({
      collection: slug as CollectionSlug,
      where,
      limit,
    })

    return NextResponse.json({ docs })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 },
    )
  }
}
