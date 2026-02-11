'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { loginAction } from '@/app/actions/auth'

export default function LoginPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleLogin = async (formData: FormData) => {
        setLoading(true)
        setError(null)

        const result = await loginAction(formData)

        if (result.success && result.redirectUrl) {
            router.push(result.redirectUrl)
            router.refresh()
        } else {
            setError(result.error || 'Terjadi kesalahan')
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex w-full relative overflow-hidden text-slate-800 bg-[#f0f9ff]">
            {/* Animated Bright Background Overlay */}
            <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_-20%,rgba(14,165,233,0.15),rgba(255,255,255,0))]" />

            {/* Floating Shapes - Blue Theme */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-sky-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
            <div className="absolute top-0 right-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute -bottom-8 left-20 w-32 h-32 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '4s' }}></div>

            {/* Left Side: Illustration / Brand */}
            <div className="hidden lg:flex w-1/2 flex-col justify-center items-center p-12 relative z-10">
                <div className="glass-card p-12 rounded-[3rem] text-center space-y-8 max-w-lg transform hover:scale-[1.02] transition-transform duration-500 border-sky-100">
                    <div className="w-28 h-28 bg-gradient-to-tr from-sky-500 to-blue-600 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-sky-200 text-6xl transform rotate-6 hover:rotate-12 transition-all duration-300">
                        �
                    </div>
                    <div>
                        <h1 className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-blue-700 mb-4 tracking-tight">
                            Smart Library
                        </h1>
                        <p className="text-lg text-slate-600 font-medium leading-relaxed">
                            Akses ribuan koleksi buku digital dan fisik dengan sistem peminjaman modern yang instan dan cerdas.
                        </p>
                    </div>

                    {/* Credentials Display Card */}
                    <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-sky-100 shadow-inner mt-4">
                        <p className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-4">Demo Access Account</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="text-left p-3 rounded-xl bg-sky-50 border border-sky-100">
                                <p className="text-[10px] font-black text-sky-500 uppercase">Admin Role</p>
                                <p className="text-sm font-bold text-slate-700">user: <span className="text-sky-600 underline">admin</span></p>
                                <p className="text-sm font-bold text-slate-700">pass: <span className="text-sky-600 underline">admin123</span></p>
                            </div>
                            <div className="text-left p-3 rounded-xl bg-blue-50 border border-blue-100">
                                <p className="text-[10px] font-black text-blue-500 uppercase">Student Role</p>
                                <p className="text-sm font-bold text-slate-700">user: <span className="text-blue-600 underline">siswa</span></p>
                                <p className="text-sm font-bold text-slate-700">pass: <span className="text-blue-600 underline">siswa123</span></p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-sky-400 animate-bounce"></span>
                        <span className="w-3 h-3 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                        <span className="w-3 h-3 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    </div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 z-10">
                <div className="w-full max-w-sm glass p-10 rounded-[2.5rem] shadow-2xl relative border-white">
                    <div className="absolute top-0 right-0 -mr-4 -mt-4 w-20 h-20 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full blur-lg opacity-30 animate-pulse"></div>

                    <div className="text-center mb-10 relative">
                        <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Selamat Datang!</h2>
                        <p className="text-slate-500 font-medium">Silakan login untuk meminjam buku</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-2xl mb-6 text-sm flex items-center gap-2 border border-red-100 shadow-sm animate-pulse">
                            ⚠️ {error}
                        </div>
                    )}

                    <form action={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Username / Email</label>
                            <div className="relative group">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl group-focus-within:scale-110 transition-transform">�</span>
                                <input
                                    name="email"
                                    type="text"
                                    className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/20 transition-all font-semibold"
                                    required
                                    placeholder="Username anda"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
                            <div className="relative group">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl group-focus-within:scale-110 transition-transform">�</span>
                                <input
                                    name="password"
                                    type="password"
                                    className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/20 transition-all font-semibold"
                                    required
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold py-4 px-4 rounded-2xl shadow-lg shadow-sky-500/40 hover:shadow-sky-500/60 transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                        >
                            {loading ? 'Sedang Masuk...' : 'Masuk ke Perpustakaan'}
                        </button>
                    </form>

                    {/* Mobile Credentials Info */}
                    <div className="lg:hidden mt-6 p-4 bg-sky-50 rounded-2xl border border-sky-100 text-center">
                        <p className="text-[10px] font-bold text-sky-500 uppercase mb-2">Demo Access</p>
                        <p className="text-xs text-slate-600 font-bold">Admin: admin / admin123</p>
                        <p className="text-xs text-slate-600 font-bold">Siswa: siswa / siswa123</p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-200/50">
                        <div className="flex justify-center gap-4 text-xs text-slate-400 font-medium bg-white/50 p-3 rounded-xl">
                            <span className="hover:text-sky-600 cursor-help transition-colors">Lupa Password?</span>
                            <span>•</span>
                            <span className="hover:text-sky-600 cursor-pointer transition-colors">Daftar Akun</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
