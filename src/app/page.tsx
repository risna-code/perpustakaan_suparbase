import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
          Perpustakaan <span className="text-blue-600">Suparbase</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-md mx-auto">
          Sistem Informasi Perpustakaan Modern dengan Next.js 15, Tailwind v4, dan Dummy Auth.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/login"
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-2xl shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-1"
        >
          Login Sekarang
        </Link>
      </div>

      <div className="mt-12 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 max-w-sm w-full">
        <h3 className="font-semibold text-gray-800 mb-2">💡 Quick Test Credentials</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li><strong>Admin:</strong> admin / admin123</li>
          <li><strong>Siswa:</strong> siswa / siswa123</li>
        </ul>
      </div>
    </div>
  )
}
