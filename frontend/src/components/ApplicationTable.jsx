// frontend/src/components/ApplicationTable.jsx

import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import axios from '../axios'
import { useAuth } from '../context/AuthContext'
import { FiInfo } from 'react-icons/fi'

const STATUS_META = {
  pending_contact: { label: '待聯繫', color: '#ff6b6b' },
  contacted:       { label: '跟進中', color: '#ffd93d' },
  completed:       { label: '已完成', color: '#00c9a7' },
  not_accepted:    { label: '未採納', color: '#9a9a9a' },
}

export default function ApplicationTable({
  title,
  params = {},
  actionSlot,
  showPayment = false,
}) {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const isAdmin = user?.is_superuser

  // ── 分頁狀態 ──
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  // 過濾條件改變時 → 跳回第一頁
  useEffect(() => {
    setPage(1)
  }, [JSON.stringify(params)])

  // ── 抓資料 ──
  const queryParams = { ...params, page, page_size: pageSize }

  const { data, isLoading } = useQuery({
    queryKey: ['applications', params, page, pageSize],
    queryFn: () =>
      axios.get('/api/applications/list/', { params: queryParams }).then((r) => r.data),
  })

  // ★ 衍生的值：必須在 useEffect 使用 totalPages 之前先算好
  const apps = data?.results || []
  const count = data?.count ?? 0
  const totalPages = Math.max(1, Math.ceil(count / pageSize))

  // 目前頁數超出總頁數（例如最後一筆被移走）→ 退回最後有效頁
  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const reload = () => {
    queryClient.invalidateQueries({ queryKey: ['applications'] })
  }

  // ── 改狀態：Admin → admin-status（任意）；Staff → staff-status（已完成鎖死）──
  const changeStatus = async (a, newStatus) => {
    if (!window.confirm(`確定將此申請改為「${STATUS_META[newStatus]?.label}」？`)) return
    const url = isAdmin
      ? `/api/applications/${a.id}/admin-status/`
      : `/api/applications/${a.id}/staff-status/`
    try {
      await axios.patch(url, { status: newStatus })
      reload()
    } catch {
      alert('無法修改：已完成申請只有 Admin 可改')
    }
  }

  if (isLoading) return <p className="py-8 text-center text-gray-500">載入中…</p>

  const statusSelect = (a) => (
    <select
      value={a.status}
      style={{ background: STATUS_META[a.status]?.color, color: '#fff' }}
      onChange={(e) => changeStatus(a, e.target.value)}
    >
      {Object.entries(STATUS_META).map(([v, meta]) => (
        <option key={v} value={v}>{meta.label}</option>
      ))}
    </select>
  )

  const statusBadge = (a, locked = false) => (
    <span
      style={{
        background: STATUS_META[a.status]?.color,
        color: '#fff',
        padding: '2px 8px',
        borderRadius: 4,
        whiteSpace: 'nowrap',
      }}
    >
      {locked ? `${STATUS_META[a.status]?.label}` : (STATUS_META[a.status]?.label || a.status)}
    </span>
  )

  return (
    <div className="w-full">
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="w-full text-sm text-left table-auto">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="px-4 py-3">稱呼</th>
              <th className="px-4 py-3">電話</th>
              <th className="px-4 py-3">WhatsApp</th>
              <th className="px-4 py-3">地區</th>
              <th className="px-4 py-3">尺數</th>
              <th className="px-4 py-3">狀態</th>
              <th className="px-4 py-3">申請日期</th>
              {showPayment && isAdmin && <th className="px-4 py-3">找數狀態</th>}
              <th className="px-4 py-3">更多</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {apps.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-gray-400">
                  （暫無申請）
                </td>
              </tr>
            ) : (
              apps.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    {a.salutation}
                    {a.company && <small className="text-gray-500 ml-1">（{a.company}）</small>}
                  </td>
                  <td className="px-4 py-3">{a.phone}</td>
                  <td className="px-4 py-3">{a.whatsapp || '—'}</td>
                  <td className="px-4 py-3">{a.district}</td>
                  <td className="px-4 py-3">{a.square_feet || '—'}</td>

                  <td className="px-4 py-3">
                    {isAdmin ? (
                      statusSelect(a)
                    ) : a.status === 'completed' ? (
                      statusBadge(a, true)
                    ) : (
                      statusSelect(a)
                    )}
                  </td>

                  <td className="px-4 py-3">{new Date(a.created_at).toLocaleDateString()}</td>

                  {showPayment && isAdmin && (
                    <td className="px-4 py-3">
                      <select
                        value={a.payment_status || 'unpaid'}
                        onChange={async (e) => {
                          await axios.patch(`/api/applications/${a.id}/payment/`, {
                            payment_status: e.target.value,
                          })
                          reload()
                        }}
                      >
                        <option value="unpaid">未找數</option>
                        <option value="paid">已找數</option>
                      </select>
                    </td>
                  )}

                  <td className="px-4 py-3">
                    {actionSlot ? (
                      actionSlot(a, reload)
                    ) : (
                      <Link
                        to={`/admin/applications/${a.id}`}
                        className="inline-flex items-center gap-1 text-black hover:text-gray-400"
                      >
                        <FiInfo size={23} />
                      </Link>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* ── 分頁控制列 ── */}
        {count > pageSize && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 px-4 py-3">
            <span className="text-sm text-gray-500">
              共 {count} 筆 · 第 {page} / {totalPages} 頁
            </span>
            <div className="flex items-center gap-2">
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value))
                  setPage(1)
                }}
                className="rounded border border-gray-300 px-2 py-1 text-sm"
              >
                <option value={10}>10 / 頁</option>
                <option value={20}>20 / 頁</option>
                <option value={50}>50 / 頁</option>
              </select>

              <button
                onClick={() => setPage((p) => p - 1)}
                disabled={page <= 1}
                className="rounded border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← 上一頁
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages}
                className="rounded border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                下一頁 →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
