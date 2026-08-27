import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  FiClipboard,
  FiClock,
  FiRefreshCw,
  FiCheckCircle,
  FiXCircle,
  FiDollarSign,
  FiBarChart2,
  FiLogOut,
  FiUser,
  FiMenu,
  FiX
} from 'react-icons/fi'
import { useState } from 'react'
import logo from '../assets/Logo.png'

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const menuItems = [
    { label: '所有申請列表', to: '/admin/applications', icon: <FiClipboard size={17} /> },
    { label: '新申請列表', to: '/admin/applications/pending', icon: <FiClock size={17} /> },
    { label: '跟進中列表', to: '/admin/applications/following', icon: <FiRefreshCw size={17} /> },
    { label: '已完成列表', to: '/admin/applications/completed', icon: <FiCheckCircle size={17} /> },
    { label: '未採納列表', to: '/admin/applications/not-accepted', icon: <FiXCircle size={17} /> },
  ]

  const superUserMenuItems = [
    { label: '結算及統計表', to: '/admin/finance', icon: <FiDollarSign size={17} /> },
    // { label: 'Staff進度', to: '/admin/staff-progress', icon: <FiBarChart2 size={17} /> },
  ]

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* 手機版遮罩 */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
        />
      )}

      {/* 左側導航欄 */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-48 bg-white border-r border-gray-200 flex flex-col
          transition-transform duration-200
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* 頂部 Logo */}
        <div className="h-14 flex items-center px-3 border-b border-gray-100">
          {/* Logo */}
          <div className="h-8 w-8 flex items-center justify-center font-bold text-gray-800">
            <Link to="/" className="flex items-center">
              <img
                src={logo}
                alt="Logo"
                style={{ height: '50px', width: 'auto' }}
                className="object-contain"
              />
            </Link>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden ml-auto p-1 rounded hover:bg-gray-100"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* 導航選單 */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.to

            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-2 px-2 py-2 mb-0.5 rounded-sm text-sm relative
                  transition-colors
                  ${isActive
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'}
                `}
              >
                {isActive && (
                  <span className="absolute left-0 top-1 bottom-1 w-0.5 bg-blue-600"></span>
                )}
                {item.icon}
                <span>{item.label}</span>
              </Link>
            )
          })}

          {user?.is_superuser && (
            <>
              <div className="my-3 mx-2 border-t border-gray-100"></div>
              {superUserMenuItems.map((item) => {
                const isActive = location.pathname.startsWith(item.to)

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setSidebarOpen(false)}
                    className={`
                      flex items-center gap-2 px-2 py-2 mb-0.5 rounded-sm text-sm relative
                      transition-colors
                      ${isActive
                        ? 'text-gray-900 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'}
                    `}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1 bottom-1 w-0.5 bg-blue-600"></span>
                    )}
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </>
          )}
        </nav>

        {/* 底部使用者資訊 + 登出 */}
        <div className="border-t border-gray-200 p-3 shrink-0">
          <div className="flex items-center gap-2 text-sm mb-2">
            <FiUser size={16} className="text-gray-500" />
            <span className="text-gray-800">{user?.username}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-2 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-sm"
          >
            <FiLogOut size={16} />
            <span>登出</span>
          </button>
        </div>
      </aside>

      {/* 右側內容區 */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* 手機版漢堡按鈕 */}
        <header className="lg:hidden h-12 bg-white border-b border-gray-200 flex items-center px-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded hover:bg-gray-100"
          >
            <FiMenu size={19} />
          </button>
        </header>

        {/* 頁面內容 */}
        <main className="flex-1 p-4 md:p-5 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
