import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
    try {
        const users = db.getUsers()
        // Return users but filter out passwords for security
        const safeUsers = users.map(user => ({
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            kelas: user.kelas
        }))

        return NextResponse.json({
            success: true,
            data: safeUsers
        })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to fetch users' },
            { status: 500 }
        )
    }
}
