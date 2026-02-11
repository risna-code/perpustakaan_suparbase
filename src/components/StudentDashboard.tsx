'use client'

import { useState } from 'react'
import { Book, Transaction } from '@/lib/types'
import { borrowBookAction, returnBookAction } from '@/app/actions/bookActions'
import { logout } from '@/app/actions/userActions'

interface Props {
    books: Book[];
    transactions: Transaction[];
}

export default function StudentDashboardClient({ books, transactions }: Props) {
    const [activeTab, setActiveTab] = useState<'catalog' | 'borrowed'>('catalog')
    const [selectedBook, setSelectedBook] = useState<Book | null>(null)
    const [quantity, setQuantity] = useState(1)
    const [showModal, setShowModal] = useState(false)

    // Form State
    const [borrowerName, setBorrowerName] = useState('')
    const [borrowerClass, setBorrowerClass] = useState('')
    const [loading, setLoading] = useState(false)
    const [returnLoading, setReturnLoading] = useState<string | null>(null)

    // Filter active borrowings
    const activeBorrowings = transactions.filter(t => t.status === 'borrowed')

    const handleBorrowClick = (book: Book) => {
        setSelectedBook(book)
        setQuantity(1)
        setBorrowerName('')
        setBorrowerClass('')
        setShowModal(true)
    }

    const handleConfirmBorrow = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!selectedBook) return

        setLoading(true)
        const result = await borrowBookAction(selectedBook.id, quantity, borrowerName, borrowerClass)
        setLoading(false)

        if (result.error) {
            alert(result.error)
        } else {
            setShowModal(false)
            setActiveTab('borrowed')
        }
    }

    const handleReturnClick = async (txId: string) => {
        if (!confirm('Kembalikan buku ini?')) return;

        setReturnLoading(txId)
        await returnBookAction(txId)
        setReturnLoading(null)
    }

    return (
        <div className="min-h-screen font-sans text-slate-800 pb-20">
            {/* Background Blob fixed */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-purple-200/40 rounded-full blur-[100px] animate-float"></div>
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="max-w-7xl mx-auto p-6 md:p-8">
                {/* Header Navbar - Glass Style */}
                <header className="glass rounded-[2rem] p-6 mb-10 flex flex-col md:flex-row justify-between items-center gap-4 animate-fade-in-up">
                    <div className="flex items-center gap-5">
                        <div className="h-14 w-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-300 transform -rotate-3 text-3xl">
                            🎓
                        </div>
                        <div>
                            <h1 className="text-2xl font-black tracking-tight text-slate-800">Perpus Siswa</h1>
                            <p className="text-sm font-medium text-slate-500">Selamat datang, semangat belajarmu luar biasa!</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-white/80 rounded-full border border-white shadow-sm text-sm font-semibold text-slate-600">
                            <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.6)]"></span>
                            <span>Siswa Online</span>
                        </div>
                        <form action={logout}>
                            <button className="text-red-500 hover:text-white hover:bg-red-500 px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 shadow-sm hover:shadow-red-200">
                                Sign Out
                            </button>
                        </form>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="space-y-8">
                    {/* Navigation Pill */}
                    <div className="flex justify-center mb-8">
                        <div className="flex bg-white/70 backdrop-blur-md p-2 rounded-2xl border border-white/50 shadow-lg shadow-purple-500/5">
                            <button
                                onClick={() => setActiveTab('catalog')}
                                className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'catalog'
                                    ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md transform scale-105'
                                    : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
                                    }`}
                            >
                                <span>📚</span> Katalog
                            </button>
                            <button
                                onClick={() => setActiveTab('borrowed')}
                                className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'borrowed'
                                    ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md transform scale-105'
                                    : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
                                    }`}
                            >
                                <span>🎒</span> Dipinjam
                                {activeBorrowings.length > 0 && (
                                    <span className="bg-white text-violet-600 text-[10px] items-center justify-center flex h-5 w-5 rounded-full shadow-sm ml-1">{activeBorrowings.length}</span>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Content Views */}
                    <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        {activeTab === 'catalog' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {books.map((book) => (
                                    <div key={book.id} className="group glass-card rounded-[2rem] overflow-hidden hover:-translate-y-2 transition-all duration-500 flex flex-col h-full hover:shadow-2xl hover:shadow-purple-500/10">
                                        {/* Cover Image Area */}
                                        <div className="h-72 overflow-hidden relative bg-slate-100">
                                            <img
                                                src={book.cover}
                                                alt={book.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                            <div className="absolute top-4 right-4">
                                                <span className="glass backdrop-blur-md text-violet-700 font-bold text-xs px-3 py-1.5 rounded-full shadow-sm">
                                                    {book.category}
                                                </span>
                                            </div>

                                            {book.stock === 0 && (
                                                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-10">
                                                    <span className="bg-red-500 text-white font-bold px-6 py-2 rounded-xl transform -rotate-12 shadow-xl shadow-red-500/30">
                                                        STOK HABIS
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Content Area */}
                                        <div className="p-6 flex-1 flex flex-col bg-white/50 backdrop-blur-sm">
                                            <h3 className="text-xl font-extrabold text-slate-800 mb-1 line-clamp-1 group-hover:text-violet-600 transition-colors">{book.title}</h3>
                                            <p className="text-slate-500 text-sm mb-4 font-semibold">{book.author}</p>

                                            <div className="flex-1"></div> {/* Spacer */}

                                            <div className="flex items-center justify-between mt-2 pt-4 border-t border-slate-100/50">
                                                <div className={`text-sm font-bold flex items-center gap-1.5 ${book.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                                                    <span className={`w-2 h-2 rounded-full ${book.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'} animate-pulse`}></span>
                                                    {book.stock} left
                                                </div>
                                                <button
                                                    onClick={() => handleBorrowClick(book)}
                                                    disabled={book.stock === 0}
                                                    className={`px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg transition-all duration-300 active:scale-95 ${book.stock > 0
                                                        ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white hover:shadow-sky-500/30 hover:brightness-110'
                                                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                        }`}
                                                >
                                                    {book.stock > 0 ? 'Pinjam Buku' : 'Habis'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'borrowed' && (
                            <div className="glass-card rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden">
                                {activeBorrowings.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center py-20 text-center">
                                        <div className="w-28 h-28 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-5xl animate-bounce shadow-inner">
                                            🤷‍♂️
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-800 mb-2">Belum Ada Pinjaman</h3>
                                        <p className="text-slate-500 font-medium max-w-sm mx-auto">
                                            Anda belum meminjam buku apapun. Yuk lihat katalog buku dan temukan bacaan menarik!
                                        </p>
                                        <button
                                            onClick={() => setActiveTab('catalog')}
                                            className="mt-8 px-8 py-3 bg-blue-100 text-blue-600 rounded-xl font-bold hover:bg-blue-200 transition-colors"
                                        >
                                            Jelajahi Katalog &rarr;
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid gap-4">
                                        {activeBorrowings.map(tx => (
                                            <div key={tx.id} className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl flex items-center justify-between border border-white hover:shadow-md transition-all">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-16 w-12 bg-slate-200 rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                                                        {tx.bookCover ? (
                                                            <img src={tx.bookCover} alt={tx.bookTitle} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <div className="w-full h-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-400">IMG</div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-lg text-slate-800">{tx.bookTitle}</h4>
                                                        <div className="flex gap-4 text-sm text-slate-500 font-medium">
                                                            <span className="flex items-center gap-1">📅 {new Date(tx.borrowDate).toLocaleDateString('id-ID')}</span>
                                                            <span className="flex items-center gap-1 text-indigo-500">🔢 Qty: {tx.quantity || 1}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleReturnClick(tx.id)}
                                                    disabled={returnLoading === tx.id}
                                                    className="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 px-6 py-3 rounded-xl font-bold transition-colors disabled:opacity-50"
                                                >
                                                    {returnLoading === tx.id ? 'Loading...' : '📚 Kembalikan'}
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </main>

                {/* Bright & Happy Modal */}
                {showModal && selectedBook && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-md transition-opacity" onClick={() => setShowModal(false)}></div>

                        <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-scale-in relative z-10 border border-slate-100">
                            {/* Modal Header */}
                            <div className="h-40 bg-gradient-to-r from-sky-500 to-blue-600 relative overflow-hidden flex items-end p-8">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-10 -mt-10 blur-xl"></div>
                                <div className="relative z-10 text-white">
                                    <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold mb-2 inline-block border border-white/30">Konfirmasi Pinjam</span>
                                    <h2 className="text-3xl font-black leading-tight">{selectedBook.title}</h2>
                                    <p className="text-sky-100 text-sm font-medium mt-1">oleh {selectedBook.author}</p>
                                </div>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="absolute top-6 right-6 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition backdrop-blur-md"
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>

                            <form onSubmit={handleConfirmBorrow} className="p-8 space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2">
                                        <label className="block text-sm font-extrabold text-slate-700 mb-2 uppercase tracking-wide">Nama Lengkap</label>
                                        <input
                                            type="text"
                                            value={borrowerName}
                                            onChange={(e) => setBorrowerName(e.target.value)}
                                            required
                                            placeholder="Nama Peserta Didik"
                                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-sky-100 focus:border-sky-500 focus:outline-none transition font-semibold"
                                        />
                                    </div>
                                    <div className="col-span-1">
                                        <label className="block text-sm font-extrabold text-slate-700 mb-2 uppercase tracking-wide">Kelas</label>
                                        <input
                                            type="text"
                                            value={borrowerClass}
                                            onChange={(e) => setBorrowerClass(e.target.value)}
                                            required
                                            placeholder="XII RPL 1"
                                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-sky-100 focus:border-sky-500 focus:outline-none transition font-semibold"
                                        />
                                    </div>
                                    <div className="col-span-1">
                                        <label className="block text-sm font-extrabold text-slate-700 mb-2 uppercase tracking-wide">Jumlah</label>
                                        <div className="flex items-center bg-slate-50 border-2 border-slate-100 rounded-2xl px-2 h-[54px]">
                                            <button
                                                type="button"
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                className="p-3 text-slate-400 hover:text-violet-600 transition text-xl font-bold"
                                            >
                                                -
                                            </button>
                                            <input
                                                type="number"
                                                min="1"
                                                max={selectedBook.stock}
                                                value={quantity}
                                                onChange={(e) => setQuantity(parseInt(e.target.value))}
                                                className="w-full bg-transparent border-none text-center font-black text-xl focus:ring-0"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setQuantity(Math.min(selectedBook.stock, quantity + 1))}
                                                className="p-3 text-slate-400 hover:text-violet-600 transition text-xl font-bold"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 flex items-center justify-end gap-3 mt-4">
                                    <button type="button" onClick={() => setShowModal(false)} className="px-6 py-3.5 rounded-2xl text-slate-500 font-bold hover:bg-slate-100 transition">
                                        Batalkan
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3.5 rounded-2xl font-bold shadow-xl shadow-sky-200 transition-all active:scale-95 disabled:opacity-50"
                                    >
                                        {loading ? 'Memproses...' : 'Pinjam Sekarang'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
