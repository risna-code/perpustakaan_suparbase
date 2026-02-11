'use server'

import { cookies } from 'next/headers'
import { supabase } from '@/lib/supabase'
import { redirect } from 'next/navigation'

export async function loginAction(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
        return { success: false, error: 'Email dan password harus diisi.' }
    }

    try {
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single()

        if (error || !user || user.password !== password) {
            return { success: false, error: 'Email atau password salah.' }
        }

        // Set secure cookies
        const cookieStore = await cookies()
        cookieStore.set('dummy_token', user.id, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 60 * 60 * 24 * 7 // 1 week
        })

        cookieStore.set('user_role', user.role, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 60 * 60 * 24 * 7
        })

        return {
            success: true,
            redirectUrl: user.role === 'admin' ? '/admin/dashboard' : '/dashboard'
        }
    } catch (error) {
        console.error('Login error:', error)
        return { success: false, error: 'Terjadi kesalahan pada server.' }
    }
}

export async function logoutAction() {
    const cookieStore = await cookies()
    cookieStore.delete('dummy_token')
    cookieStore.delete('user_role')
    redirect('/login')
}
