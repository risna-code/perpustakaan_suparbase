import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
    try {
        const transactions = db.getTransactions()
        return NextResponse.json({
            success: true,
            data: transactions
        })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to fetch transactions' },
            { status: 500 }
        )
    }
}
