'use server'

import { supabase } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function addUser(formData: FormData) {
    const email = formData.get('username') as string // Using 'username' field as email
    const password = formData.get('password') as string
    const name = formData.get('name') as string
    const kelas = formData.get('kelas') as string

    try {
        const { data: existing } = await supabase
            .from('users')
            .select('email')
            .eq('email', email)
            .single()

        if (existing) return { error: 'Email/Username sudah digunakan' }

        const { error } = await supabase
            .from('users')
            .insert([{
                email,
                password,
                name,
                kelas,
                role: 'siswa',
                phone: '-'
            }])

        if (error) throw error

        revalidatePath('/admin/dashboard')
        return { success: true }
    } catch (error) {
        console.error(error)
        return { error: 'Gagal menambah siswa' }
    }
}

export async function deleteUser(id: string) {
    try {
        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', id)

        if (error) throw error

        revalidatePath('/admin/dashboard')
        return { success: true }
    } catch (error) {
        console.error(error)
        return { error: 'Gagal menghapus siswa' }
    }
}

export async function logout() {
    const cookieStore = await cookies()
    cookieStore.set('dummy_token', '', { expires: new Date(0) })
    redirect('/login')
}
