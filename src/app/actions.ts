'use server'

import { cookies } from 'next/headers'
import { getDummyUser } from '@/lib/dummyData'
import { redirect } from 'next/navigation'

export async function loginAction(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const user = getDummyUser(email)

    if (user && user.password === password) {
        const cookieStore = await cookies()
        cookieStore.set('dummy_token', user.id)

        if (user.role === 'admin') {
            redirect('/admin/dashboard')
        } else {
            redirect('/dashboard')
        }
    }

    return { error: 'Invalid credentials' }
}

export async function logoutAction() {
    const cookieStore = await cookies()
    cookieStore.delete('dummy_token')
    redirect('/login')
}
