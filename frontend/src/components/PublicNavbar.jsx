import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/Logo.png'

// 主綠色 #88C520
const PRIMARY_GREEN = '#88C520'

// NavLink 樣式，Inter Light（桌面版）
const navLinkClass = ({ isActive }) =>
  `px-4 py-2 text-sm transition-colors font-light ${
    isActive
      ? 'text-gray-900 border-b-2'
      : 'text-gray-600 hover:text-gray-900'
  }`

// 手機版選單樣式
const mobileNavClass = ({ isActive }) =>
  `mx-2 block w-full px-4 py-3 text-base font-light border-b border-gray-200 transition-colors ${
    isActive
      ? 'text-gray-900 border-l-4'
      : 'text-gray-600 hover:bg-gray-50'
  }`

export default function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // 點擊連結自動關閉手機選單
  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <>
      {/* 頂部導航列 */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Logo"
              style={{ height: '40px', width: 'auto' }}
              className="object-contain"
            />
          </Link>

          {/* 桌面版導航 md 以上顯示 */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass} style={({ isActive }) => isActive ? { borderColor: PRIMARY_GREEN } : {}}>
              首頁
            </NavLink>
            <NavLink to="/service" className={navLinkClass} style={({ isActive }) => isActive ? { borderColor: PRIMARY_GREEN } : {}}>
              服務項目
            </NavLink>
            <NavLink to="/case" className={navLinkClass} style={({ isActive }) => isActive ? { borderColor: PRIMARY_GREEN } : {}}>
              案例展示
            </NavLink>
            <NavLink to="/about" className={navLinkClass} style={({ isActive }) => isActive ? { borderColor: PRIMARY_GREEN } : {}}>
              關於我們
            </NavLink>
            <NavLink to="/faq" className={navLinkClass} style={({ isActive }) => isActive ? { borderColor: PRIMARY_GREEN } : {}}>
              常見問題
            </NavLink>

            {/* 綠色按鈕：報格與申請 */}
            <NavLink
              to="/apply"
              className="ml-4 rounded-lg px-4 py-2 text-sm text-white font-light transition-opacity hover:opacity-90"
              style={{ backgroundColor: PRIMARY_GREEN }}
            >
              報格與申請
            </NavLink>
          </div>

          {/* 手機漢堡按鈕 md以下顯示 */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="開啟選單"
          >
            {/* 漢堡 / 關閉圖示 */}
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>

        {/* 手機下拉選單 */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="flex flex-col">
              <NavLink to="/" end className={mobileNavClass} style={({ isActive }) => isActive ? { borderLeftColor: PRIMARY_GREEN } : {}} onClick={closeMobileMenu}>
                首頁
              </NavLink>
              <NavLink to="/service" className={mobileNavClass} style={({ isActive }) => isActive ? { borderLeftColor: PRIMARY_GREEN } : {}} onClick={closeMobileMenu}>
                服務項目
              </NavLink>
              <NavLink to="/case" className={mobileNavClass} style={({ isActive }) => isActive ? { borderLeftColor: PRIMARY_GREEN } : {}} onClick={closeMobileMenu}>
                案例展示
              </NavLink>
              <NavLink to="/about" className={mobileNavClass} style={({ isActive }) => isActive ? { borderLeftColor: PRIMARY_GREEN } : {}} onClick={closeMobileMenu}>
                關於我們
              </NavLink>
              <NavLink to="/faq" className={mobileNavClass} style={({ isActive }) => isActive ? { borderLeftColor: PRIMARY_GREEN } : {}} onClick={closeMobileMenu}>
                常見問題
              </NavLink>
              <div className="p-4">
                <NavLink
                  to="/apply"
                  onClick={closeMobileMenu}
                  className="block w-full text-center rounded-lg px-4 py-2 text-base text-white font-light"
                  style={{ backgroundColor: PRIMARY_GREEN }}
                >
                  報格與申請
                </NavLink>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* 右下角固定 Whatsapp 浮鈕，永遠在螢幕右下角 */}
      <Link
        to="https://wa.me/你的whatsapp號碼"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow-lg hover:shadow-xl transition-shadow"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <span className="text-xl" style={{ color: PRIMARY_GREEN }}>💬</span>
        <span className="text-sm font-light" style={{ color: PRIMARY_GREEN }}>歡迎Whatsapp 聯絡我們</span>
      </Link>
    </>
  )
}
