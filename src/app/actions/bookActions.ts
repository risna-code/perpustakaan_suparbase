'use server'

import { supabase } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'

export async function addBook(formData: FormData) {
    const title = formData.get('title') as string
    const author = formData.get('author') as string
    const category = formData.get('category') as string
    const stock = parseInt(formData.get('stock') as string)
    const cover = (formData.get('cover') as string) || ('https://placehold.co/400x600?text=' + encodeURIComponent(title))

    try {
        const { error } = await supabase
            .from('books')
            .insert([{ title, author, category, stock, cover }])

        if (error) throw error

        revalidatePath('/admin/dashboard')
        revalidatePath('/dashboard')
        return { success: true }
    } catch (error) {
        console.error(error)
        return { success: false, error: 'Gagal menambah buku' }
    }
}

export async function updateBook(formData: FormData) {
    const id = parseInt(formData.get('id') as string)
    const title = formData.get('title') as string
    const author = formData.get('author') as string
    const category = formData.get('category') as string
    const stock = parseInt(formData.get('stock') as string)
    const cover = formData.get('cover') as string

    try {
        const { error } = await supabase
            .from('books')
            .update({ title, author, category, stock, cover })
            .eq('id', id)

        if (error) throw error

        revalidatePath('/admin/dashboard')
        revalidatePath('/dashboard')
        return { success: true }
    } catch (error) {
        console.error(error)
        return { success: false, error: 'Gagal update buku' }
    }
}

export async function deleteBook(id: number) {
    try {
        const { error } = await supabase
            .from('books')
            .delete()
            .eq('id', id)

        if (error) throw error

        revalidatePath('/admin/dashboard')
        revalidatePath('/dashboard')
        return { success: true }
    } catch (error) {
        console.error(error)
        return { success: false, error: 'Gagal menghapus buku' }
    }
}

export async function borrowBookAction(bookId: number, quantity: number, borrowerName: string, borrowerClass: string) {
    try {
        // Get current stock
        const { data: book, error: fetchError } = await supabase
            .from('books')
            .select('stock')
            .eq('id', bookId)
            .single()

        if (fetchError || !book || book.stock < quantity) {
            return { error: 'Stok tidak mencukupi' }
        }

        // Update stock
        const { error: updateError } = await supabase
            .from('books')
            .update({ stock: book.stock - quantity })
            .eq('id', bookId)

        if (updateError) throw updateError

        // Create transaction
        const { error: txError } = await supabase
            .from('transactions')
            .insert([{
                book_id: bookId,
                student_name: borrowerName,
                student_class: borrowerClass,
                quantity: quantity,
                status: 'borrowed'
            }])

        if (txError) throw txError

        revalidatePath('/dashboard')
        revalidatePath('/admin/dashboard')
        return { success: true }
    } catch (error) {
        console.error(error)
        return { error: 'Terjadi kesalahan saat meminjam' }
    }
}

export async function returnBookAction(transactionId: string) {
    try {
        const { data: transaction, error: txFetchError } = await supabase
            .from('transactions')
            .select('*')
            .eq('id', transactionId)
            .single()

        if (txFetchError || !transaction || transaction.status === 'returned') {
            return { error: 'Transaksi tidak valid' }
        }

        // Get book stock
        const { data: book, error: bookFetchError } = await supabase
            .from('books')
            .select('stock')
            .eq('id', transaction.book_id)
            .single()

        if (bookFetchError) throw bookFetchError

        // Update book stock
        await supabase
            .from('books')
            .update({ stock: book.stock + transaction.quantity })
            .eq('id', transaction.book_id)

        // Update transaction status
        await supabase
            .from('transactions')
            .update({
                status: 'returned',
                return_date: new Date().toISOString()
            })
            .eq('id', transactionId)

        revalidatePath('/dashboard')
        revalidatePath('/admin/dashboard')
        return { success: true }
    } catch (error) {
        console.error(error)
        return { error: 'Gagal mengembalikan buku' }
    }
}
