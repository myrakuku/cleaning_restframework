import { Outlet } from 'react-router-dom'
import PublicNavbar from './PublicNavbar'

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} BAOBAO CLEANING ENGINEERING CO., LTD
      </footer>
    </div>
  )
}
