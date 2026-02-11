import { cookies } from 'next/headers'
import { supabase } from '@/lib/supabase'

export async function getUserRole() {
    const cookieStore = await cookies()
    const userId = cookieStore.get('dummy_token')?.value

    if (!userId) return null

    const { data: user } = await supabase
        .from('users')
        .select('role')
        .eq('id', userId)
        .single()

    return user?.role || 'siswa'
}

export async function getSessionUser() {
    const cookieStore = await cookies()
    const userId = cookieStore.get('dummy_token')?.value

    if (!userId) return null

    const { data: user } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

    return user
}
