// frontend/src/pages/admin/Finance.jsx

import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from '../../axios'
import ApplicationTable from '../../components/ApplicationTable'

export default function Finance() {
  // 當前年份作為預設值
  const currentYear = new Date().getFullYear()
  // 可選年份：2026 到今年
  const availableYears = useMemo(() => {
    const startYear = 2026
    const years = []
    for (let y = startYear; y <= currentYear; y++) {
      years.push(y)
    }
    return years
  }, [currentYear])

  const [year, setYear] = useState(String(currentYear))
  const [month, setMonth] = useState('')
  const [pay, setPay] = useState('')

  // 過濾條件
  const params = {
    status: 'completed',
    ...(pay && { payment_status: pay }),
    ...(year && { year }),
    ...(month && { month }),
  }

  // ★ 統計用：不分頁，拿全部資料（★ 記得解構 isLoading）
  const { data: statsApps = [], isLoading } = useQuery({
    queryKey: ['applications', 'stats', params],
    queryFn: () =>
      axios.get('/api/applications/list/', {
        params: { ...params, no_pagination: 1 },
      }).then((r) => r.data),
  })

  const paidCount = statsApps.filter((a) => a.payment_status === 'paid').length
  const unpaidCount = statsApps.filter((a) => a.payment_status !== 'paid').length

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">結算及統計表</h1>

      {!isLoading && (
        <div className="mb-4 grid grid-cols-5 gap-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-gray-800">{statsApps.length}</div>
            <div className="text-xs text-gray-500">總計（目前篩選）</div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
            <div className="text-2xl font-bold text-emerald-600">{paidCount}</div>
            <div className="text-xs text-emerald-700">✅ 已找數</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
            <div className="text-2xl font-bold text-amber-600">{unpaidCount}</div>
            <div className="text-xs text-amber-700">⏳ 未找數</div>
          </div>
        </div>
      )}

      {/* ── 過濾器 ── */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        >
          <option value="">全部年份</option>
          {availableYears.map((y) => (
            <option key={y} value={String(y)}>{y}</option>
          ))}
        </select>

        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        >
          <option value="">全部月份</option>
          {[...Array(12)].map((_, i) => (
            <option key={i + 1} value={i + 1}>{i + 1} 月</option>
          ))}
        </select>

        <select
          value={pay}
          onChange={(e) => setPay(e.target.value)}
          className="rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        >
          <option value="">全部狀態</option>
          <option value="paid">已找數</option>
          <option value="unpaid">未找數</option>
        </select>
      </div>

      {/* ── 表格（showPayment → Admin 可直接改找數狀態，改完即時刷新）── */}
      <ApplicationTable title="已完成申請" params={params} showPayment />
    </div>
  )
}
