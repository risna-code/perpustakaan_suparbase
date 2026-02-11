import { supabase } from '@/lib/supabase'
import AdminDashboardClient from '@/components/AdminDashboard'

// Force dynamic behavior so it always fetches fresh data on load
export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
    // 1. Fetch Books
    const { data: booksData } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false })

    const books = booksData || []

    // 2. Fetch Transactions with Book relation
    const { data: transactionsData } = await supabase
        .from('transactions')
        .select('*, book:books(*)')
        .order('borrow_date', { ascending: false })

    const transactions = (transactionsData || []).map((tx: any) => ({
        ...tx,
        bookId: tx.book_id,
        bookTitle: tx.book?.title || 'Unknown Book',
        bookCover: tx.book?.cover,
        status: tx.status as 'borrowed' | 'returned',
        borrowDate: tx.borrow_date,
        returnDate: tx.return_date,
        studentName: tx.student_name,
        studentClass: tx.student_class
    }))

    // 3. Fetch Users
    const { data: usersData } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false })

    const users = (usersData || []).map((u: any) => ({
        ...u,
        role: u.role as 'admin' | 'siswa'
    }))

    return (
        <AdminDashboardClient books={books} transactions={transactions} users={users} />
    )
}
