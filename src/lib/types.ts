export type User = {
    id: string
    email: string
    password?: string
    name: string
    kelas: string
    phone?: string
    role: 'admin' | 'siswa' | string
    created_at?: string
}

export type Book = {
    id: number
    title: string
    author: string
    category: string
    stock: number
    cover?: string
    created_at?: string
}

export type Transaction = {
    id: string
    book_id: number
    bookId: number // Keeping camelCase for component compatibility if needed
    bookTitle: string
    bookCover?: string
    student_name: string
    student_class: string
    studentName: string // CamelCase mapping
    studentClass: string // CamelCase mapping
    borrow_date: string
    borrowDate: string // CamelCase mapping
    return_date?: string
    returnDate?: string // CamelCase mapping
    status: 'borrowed' | 'returned' | string
    quantity: number
}
