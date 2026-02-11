'use client'

import { useState } from 'react'
import { Book, Transaction, User } from '@/lib/types'
import { addBook, updateBook, deleteBook } from '@/app/actions/bookActions'
import { addUser, deleteUser, logout } from '@/app/actions/userActions'

interface Props {
    books: Book[];
    transactions: Transaction[];
    users: User[];
}

export default function AdminDashboardClient({ books, transactions, users }: Props) {
    const [activeTab, setActiveTab] = useState<'books' | 'users'>('books')

    // Book Modal State
    const [isBookModalOpen, setIsBookModalOpen] = useState(false)
    const [editingBook, setEditingBook] = useState<Book | null>(null)

    // User Modal State
    const [isUserModalOpen, setIsUserModalOpen] = useState(false)

    // Stats
    const totalBooks = books.length;
    const activeLoans = transactions.filter(t => t.status === 'borrowed').length;
    const totalStudents = users.filter(u => u.role === 'siswa').length;

    // -- BOOK HANDLERS --
    const handleAddBookClick = () => {
        setEditingBook(null)
        setIsBookModalOpen(true)
    }
    const handleEditBookClick = (book: Book) => {
        setEditingBook(book)
        setIsBookModalOpen(true)
    }
    const handleDeleteBookClick = async (id: number) => {
        if (confirm('Hapus buku ini secara permanen?')) { await deleteBook(id); }
    }
    const handleBookSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        if (editingBook) {
            formData.append('id', editingBook.id.toString())
            await updateBook(formData)
        } else {
            await addBook(formData)
        }
        setIsBookModalOpen(false)
    }

    // -- USER HANDLERS --
    const handleAddUserClick = () => setIsUserModalOpen(true)
    const handleDeleteUserClick = async (id: string) => {
        if (confirm('Hapus user ini?')) {
            const res = await deleteUser(id)
            if (res.error) alert(res.error)
        }
    }
    const handleUserSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const res = await addUser(formData)
        if (res.error) {
            alert(res.error)
        } else {
            setIsUserModalOpen(false)
        }
    }

    return (
        <div className="min-h-screen font-sans text-slate-800 pb-20">
            {/* Sidebar / Topbar Hybrid - Glassmorphism */}
            <header className="glass sticky top-4 mx-6 rounded-[2rem] z-30 shadow-sm mt-4">
                <div className="px-8 h-20 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-sky-200 text-xl">
                            A
                        </div>
                        <h1 className="font-extrabold text-2xl tracking-tight text-slate-800">Admin<span className="text-sky-500">Panel</span></h1>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="text-sm text-slate-500 hidden md:block font-medium">
                            <span className="bg-slate-100 px-3 py-1 rounded-full text-slate-600">Administrator</span>
                        </div>
                        <form action={logout}>
                            <button className="text-sm font-bold text-red-500 hover:bg-red-50 px-5 py-2.5 rounded-xl transition hover:shadow-lg hover:shadow-red-100">Logout</button>
                        </form>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto p-6 md:p-8 space-y-10 animate-fade-in-up">

                {/* Dashboard Header & KPIs */}
                <div>
                    <h2 className="text-3xl font-black mb-8 text-slate-800">Overview Perpustakaan</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* KPI Card 1 */}
                        <div className="group glass-card p-8 rounded-[2rem] hover:shadow-xl hover:shadow-blue-100 transition-all duration-300 cursor-default relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-100 rounded-full blur-2xl opacity-50 block group-hover:scale-150 transition-transform"></div>

                            <div className="flex justify-between items-start mb-6 relative">
                                <div className="p-4 bg-blue-50 rounded-2xl text-blue-600 shadow-sm">
                                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                </div>
                                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">+2 Baru</span>
                            </div>
                            <h3 className="text-slate-500 font-bold text-sm mb-1 uppercase tracking-wider">Total Koleksi</h3>
                            <p className="text-4xl font-black text-slate-800">{totalBooks}</p>
                        </div>

                        {/* KPI Card 2 */}
                        <div className="group glass-card p-8 rounded-[2rem] hover:shadow-xl hover:shadow-amber-100 transition-all duration-300 cursor-default relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-amber-100 rounded-full blur-2xl opacity-50 block group-hover:scale-150 transition-transform"></div>

                            <div className="flex justify-between items-start mb-6 relative">
                                <div className="p-4 bg-amber-50 rounded-2xl text-amber-600 shadow-sm">
                                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <span className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full">Active</span>
                            </div>
                            <h3 className="text-slate-500 font-bold text-sm mb-1 uppercase tracking-wider">Sedang Dipinjam</h3>
                            <p className="text-4xl font-black text-slate-800">{activeLoans}</p>
                        </div>

                        {/* KPI Card 3 */}
                        <div className="group glass-card p-8 rounded-[2rem] hover:shadow-xl hover:shadow-indigo-100 transition-all duration-300 cursor-default relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-indigo-100 rounded-full blur-2xl opacity-50 block group-hover:scale-150 transition-transform"></div>

                            <div className="flex justify-between items-start mb-6 relative">
                                <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600 shadow-sm">
                                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                </div>
                            </div>
                            <h3 className="text-slate-500 font-bold text-sm mb-1 uppercase tracking-wider">Siswa Terdaftar</h3>
                            <p className="text-4xl font-black text-slate-800">{totalStudents}</p>
                        </div>
                    </div>
                </div>

                {/* Main Action Area */}
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Left Column: Management Tables */}
                    <div className="lg:w-2/3 space-y-8">
                        {/* Tabs */}
                        <div className="flex items-center gap-8 border-b-2 border-slate-100 pb-0">
                            <button
                                onClick={() => setActiveTab('books')}
                                className={`pb-4 text-base font-bold transition-all relative ${activeTab === 'books' ? 'text-sky-600' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                Manajemen Buku
                                {activeTab === 'books' && <span className="absolute bottom-[-2px] left-0 w-full h-1 bg-sky-600 rounded-t-full"></span>}
                            </button>
                            <button
                                onClick={() => setActiveTab('users')}
                                className={`pb-4 text-base font-bold transition-all relative ${activeTab === 'users' ? 'text-sky-600' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                Manajemen Siswa
                                {activeTab === 'users' && <span className="absolute bottom-[-2px] left-0 w-full h-1 bg-sky-600 rounded-t-full"></span>}
                            </button>
                        </div>

                        {/* Content: Books */}
                        {activeTab === 'books' && (
                            <div className="glass-card rounded-[2rem] overflow-hidden animate-fade-in-up">
                                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white/40">
                                    <h3 className="font-bold text-slate-800 text-lg">Daftar Inventaris</h3>
                                    <button onClick={handleAddBookClick} className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-sky-500/20">
                                        + Tambah Buku
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs tracking-wider">
                                            <tr>
                                                <th className="p-5 pl-8">Informasi Buku</th>
                                                <th className="p-5 text-center">Stok</th>
                                                <th className="p-5 text-right pr-8">Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {books.map((book) => (
                                                <tr key={book.id} className="group hover:bg-slate-50/80 transition">
                                                    <td className="p-5 pl-8">
                                                        <div className="flex gap-4 items-center">
                                                            <div className="w-12 h-16 rounded-lg bg-slate-200 overflow-hidden flex-shrink-0 shadow-sm group-hover:shadow-md transition">
                                                                <img src={book.cover} className="w-full h-full object-cover" alt="" />
                                                            </div>
                                                            <div>
                                                                <p className="font-bold text-slate-800 text-base line-clamp-1 group-hover:text-violet-600 transition">{book.title}</p>
                                                                <span className="text-xs text-slate-500 bg-white border border-slate-100 px-2 py-1 rounded-md mt-1 inline-block font-medium">{book.category}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-5 text-center">
                                                        <span className={`font-bold px-3 py-1.5 rounded-lg text-xs ${book.stock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                                            {book.stock} unit
                                                        </span>
                                                    </td>
                                                    <td className="p-5 text-right pr-8">
                                                        <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button onClick={() => handleEditBookClick(book)} className="text-slate-500 hover:text-sky-600 font-bold text-xs bg-slate-100 hover:bg-sky-100 px-3 py-1.5 rounded-lg transition">Edit</button>
                                                            <button onClick={() => handleDeleteBookClick(book.id)} className="text-slate-500 hover:text-red-600 font-bold text-xs bg-slate-100 hover:bg-red-100 px-3 py-1.5 rounded-lg transition">Hapus</button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Content: Users */}
                        {activeTab === 'users' && (
                            <div className="glass-card rounded-[2rem] overflow-hidden animate-fade-in-up">
                                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white/40">
                                    <h3 className="font-bold text-slate-800 text-lg">Database Siswa</h3>
                                    <button onClick={handleAddUserClick} className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-emerald-500/20">
                                        + Registrasi Siswa
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs tracking-wider">
                                            <tr>
                                                <th className="p-5 pl-8">Nama Lengkap</th>
                                                <th className="p-5">Kelas</th>
                                                <th className="p-5">Credential</th>
                                                <th className="p-5 text-right pr-8">Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {users.filter(u => u.role === 'siswa').map(user => (
                                                <tr key={user.id} className="hover:bg-slate-50/80 transition">
                                                    <td className="p-5 pl-8">
                                                        <div className="font-bold text-slate-800 text-base">{user.name}</div>
                                                    </td>
                                                    <td className="p-5">
                                                        <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded font-medium text-xs border border-slate-200">{user.kelas}</span>
                                                    </td>
                                                    <td className="p-5">
                                                        <div className="flex flex-col text-xs gap-1">
                                                            <div className="flex items-center gap-1 text-slate-500">
                                                                <span>👤</span> <span className="font-mono">{user.email}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1 text-slate-400">
                                                                <span>🔑</span> <span className="font-mono">{user.password}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-5 text-right pr-8">
                                                        <button
                                                            onClick={() => handleDeleteUserClick(user.id)}
                                                            className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg text-xs font-bold transition"
                                                        >
                                                            Hapus
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Activity Feed */}
                    <div className="lg:w-1/3">
                        <div className="glass-card rounded-[2rem] sticky top-32">
                            <div className="p-6 border-b border-slate-100 bg-white/40">
                                <h3 className="font-bold text-slate-800 text-lg">Aktivitas Terkini</h3>
                            </div>
                            <div className="p-6 space-y-6 max-h-[500px] overflow-y-auto custom-scrollbar">
                                {transactions.length === 0 ? (
                                    <div className="text-center py-10 text-slate-400 text-sm font-medium">Belum ada aktivitas.</div>
                                ) : (
                                    [...transactions].reverse().map(tx => (
                                        <div key={tx.id} className="flex gap-4 relative pb-2 group">
                                            {/* Timeline Line */}
                                            <div className="absolute left-[19px] top-10 bottom-[-24px] w-0.5 bg-slate-100 group-last:hidden"></div>

                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 shadow-sm border-4 border-white z-10 ${tx.status === 'borrowed' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                                {tx.status === 'borrowed' ? '⏳' : '✅'}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-800">
                                                    {tx.status === 'borrowed' ? 'Peminjaman Baru' : 'Pengembalian Buku'}
                                                </p>
                                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                                    <span className="font-semibold text-slate-700">{tx.studentName}</span> meminjam <span className="italic text-slate-600">"{tx.bookTitle}"</span>
                                                </p>
                                                <p className="text-[10px] text-slate-400 mt-1 font-medium bg-slate-50 inline-block px-1.5 rounded">
                                                    {new Date(tx.borrowDate).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>

            </main>

            {/* Modals (Book / User) */}
            {(isBookModalOpen || isUserModalOpen) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-md" onClick={() => { setIsBookModalOpen(false); setIsUserModalOpen(false); }}></div>

                    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-8 border border-slate-100 relative z-10 animate-scale-in">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-black text-slate-800">
                                {isBookModalOpen ? (editingBook ? 'Edit Data Buku' : 'Tambah Buku') : 'Registrasi Siswa'}
                            </h2>
                            <button
                                onClick={() => { setIsBookModalOpen(false); setIsUserModalOpen(false); }}
                                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                            >
                                ✕
                            </button>
                        </div>

                        {isBookModalOpen ? (
                            <form onSubmit={handleBookSubmit} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Judul Buku</label>
                                    <input name="title" defaultValue={editingBook?.title} required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-sky-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" placeholder="Harry Potter..." />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Penulis</label>
                                    <input name="author" defaultValue={editingBook?.author} required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-sky-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" placeholder="J.K. Rowling" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">URL Sampul Buku (Image URL)</label>
                                    <input name="cover" defaultValue={editingBook?.cover} required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-sky-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" placeholder="https://example.com/image.jpg" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Kategori</label>
                                        <input name="category" defaultValue={editingBook?.category} required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-sky-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" placeholder="Fiksi" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Stok</label>
                                        <input name="stock" type="number" min="0" defaultValue={editingBook?.stock ?? 5} required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-sky-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" />
                                    </div>
                                </div>
                                <button type="submit" className="w-full py-4 bg-sky-600 text-white rounded-2xl font-bold hover:bg-sky-700 shadow-xl shadow-sky-500/30 transition mt-4 hover:-translate-y-1">Simpan Data</button>
                            </form>
                        ) : (
                            <form onSubmit={handleUserSubmit} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Nama Siswa</label>
                                    <input name="name" required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-emerald-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" placeholder="Budi Santoso" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Kelas</label>
                                    <input name="kelas" required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-emerald-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" placeholder="XII IPA 1" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Username</label>
                                        <input name="username" required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-emerald-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Password</label>
                                        <input name="password" required className="w-full px-5 py-3 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-emerald-100 focus:bg-white focus:outline-none transition font-semibold text-slate-800" />
                                    </div>
                                </div>
                                <button type="submit" className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 shadow-xl shadow-emerald-500/30 transition mt-4 hover:-translate-y-1">Buat Akun</button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
