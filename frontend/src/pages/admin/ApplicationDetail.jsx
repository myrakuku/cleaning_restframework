// frontend/src/pages/admin/ApplicationDetail.jsx

import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from '../../axios'
import { useAuth } from '../../context/AuthContext'

const STATUS_META = {
  pending_contact: { label: '待聯繫', color: '#ff6b6b' },
  contacted:       { label: '跟進中', color: '#ffd93d' },
  completed:       { label: '已完成', color: '#00c9a7' },
  not_accepted:    { label: '未採納', color: '#9a9a9a' },
}

const SERVICE_TYPES = [
  ['office',     '辦公室清潔'],
  ['home',       '家居清潔'],
  ['deep',       '深層清潔'],
  ['renovation', '裝修後清潔'],
  ['move_in',    '入伙前清潔'],
  ['carpet',     '洗地毯'],
  ['floor',      '地板打蠟／拋光'],
  ['window',     '玻璃幕牆／抹窗'],
  ['other',      '其他'],
]

const inputClass =
  'w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 mb-2'
const labelClass = 'block text-sm font-medium text-gray-700 mb-1'
const sectionClass = 'rounded-xl border border-gray-200 bg-white p-5 shadow-sm mb-5'
const sectionTitle = 'text-base font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2'

export default function ApplicationDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const queryClient = useQueryClient()

  const [detailForm, setDetailForm] = useState({})
  const [logNote, setLogNote] = useState('')
  const [msg, setMsg] = useState('')                    // 頂部提示（其他操作用）
  const [detailMsg, setDetailMsg] = useState(null)      // 儲存補充資料按鈕下方的提示
  const detailTimer = useRef(null)                      // 5 秒自動消失的 timer

  // ── 刷新：所有相關 query 失效 → 即時重新抓取 ──
  const reload = () => {
    queryClient.invalidateQueries({ queryKey: ['applications'] })
    queryClient.invalidateQueries({ queryKey: ['application-logs'] })
  }

  // ── 資料 ──
  const { data: app, isLoading } = useQuery({
    queryKey: ['applications', 'detail', id],
    queryFn: () => axios.get(`/api/applications/${id}/`).then((r) => r.data),
  })

  const { data: detail } = useQuery({
    queryKey: ['application-detail', id],
    queryFn: () => axios.get(`/api/applications/${id}/detail/`).then((r) => r.data),
  })

  const { data: staffList = [] } = useQuery({
    queryKey: ['staff'],
    queryFn: () => axios.get('/api/staff/').then((r) => r.data),
  })

  // ★ 跟進紀錄：獨立 useQuery → 即時更新
  const { data: logs = [] } = useQuery({
    queryKey: ['application-logs', id],
    queryFn: () => axios.get(`/api/applications/${id}/followups/`).then((r) => r.data),
  })

  // detail 載入後同步到表單
  useEffect(() => {
    if (detail) setDetailForm(detail)
  }, [detail])

  // ── 頂部提示（3 秒）──
  const flash = (m) => {
    setMsg(m)
    setTimeout(() => setMsg(''), 3000)
  }

  // ── 儲存按鈕下方提示（5 秒，綠色成功／紅色失敗）──
  const flashDetail = (type, text) => {
    if (detailTimer.current) clearTimeout(detailTimer.current)   // 連續按也重置計時
    setDetailMsg({ type, text })
    detailTimer.current = setTimeout(() => setDetailMsg(null), 5000)
  }

  // ── 統一動作包裝（其他操作）──
  const run = async (fn, successMsg) => {
    try {
      await fn()
      reload()
      flash(successMsg)
    } catch {
      flash('操作失敗，請重試')
    }
  }

  // ── 動作函數 ──
  const assignTo = (userId) =>
    run(
      () => axios.patch(`/api/applications/${id}/`, { assigned_to: userId || null }),
      '負責人已更新'
    )

  const changeStatus = async (status) => {
    if (!window.confirm(`確定將此申請改為「${STATUS_META[status]?.label}」？`)) return
    const url = user?.is_superuser
      ? `/api/applications/${id}/admin-status/`
      : `/api/applications/${id}/staff-status/`
    try {
      await axios.patch(url, { status })
      reload()
      flash('狀態已更新')
    } catch {
      flash('無法修改：已完成申請只有 Admin 可改')
    }
  }


  const changePayment = (payment_status) =>
    run(() => axios.patch(`/api/applications/${id}/payment/`, { payment_status }), '找數狀態已更新')

  const addLog = (action, note) =>
    run(() => axios.post(`/api/applications/${id}/followups/`, { action, note }), '已記錄')

  const submitLog = async (e) => {
    e.preventDefault()
    if (!logNote.trim()) return
    await addLog('note', logNote)
    setLogNote('')
  }

  // ★ 儲存補充資料：成功/失敗 → 按鈕下方綠色/紅色提示 + 即時刷新
  const saveDetail = async (e) => {
    e.preventDefault()
    try {
      await axios.patch(`/api/applications/${id}/detail/`, detailForm)
      queryClient.invalidateQueries({ queryKey: ['application-detail'] })  // 更新「最後更新」時間
      reload()
      flashDetail('success', '成功修改！')
    } catch {
      flashDetail('error', '無法修改！')
    }
  }

  if (isLoading || !app) return <p className="p-8 text-gray-500">載入中…</p>

  return (
    <div className="mx-auto max-w-3xl p-4">
      {/* ── 標題 ── */}
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-xl font-bold">
          申請 #{app.id}：{app.salutation}
          {app.company && <span className="text-sm text-gray-500">（{app.company}）</span>}
        </h1>
        <span className="text-sm text-gray-400">
          申請日期：{new Date(app.created_at).toLocaleDateString()}
        </span>
      </div>

      {msg && (
        <div className="mb-4 rounded bg-teal-50 px-4 py-2 text-sm text-teal-700">
          ✅ {msg}
        </div>
      )}

      {/* ── ① 客人申請資料 ── */}
      <section className={sectionClass}>
        <h2 className={sectionTitle}>📋 申請資料（客人填寫）</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <p><span className="text-gray-500">電話：</span>{app.phone}</p>
          <p><span className="text-gray-500">WhatsApp：</span>{app.whatsapp || '—'}</p>
          <p><span className="text-gray-500">Email：</span>{app.email || '—'}</p>
          <p><span className="text-gray-500">地區：</span>{app.district}</p>
          <p><span className="text-gray-500">尺數：</span>{app.square_feet || '—'}</p>
          <p><span className="text-gray-500">狀態：</span>
            <span
              className="rounded px-2 py-0.5 text-xs font-medium text-white"
              style={{ background: STATUS_META[app.status]?.color }}
            >
              {app.status_display}
            </span>
          </p>
        </div>
        {app.remark && (
          <p className="mt-3 text-sm"><span className="text-gray-500">備注：</span>{app.remark}</p>
        )}
      </section>

      {/* ── ② 狀態與處理 ── */}
      <section className={sectionClass}>
        <h2 className={sectionTitle}>📌 狀態與處理</h2>

        {/* 狀態：Admin 任意改；Staff 可改但已完成鎖定 */}
        <div className="mb-3 flex items-center gap-2">
          <span className={labelClass}>狀態：</span>
          {user?.is_superuser ? (
            <>
              <select
                value={app.status}
                onChange={(e) => changeStatus(e.target.value)}
                className="rounded border border-gray-300 px-2 py-1 text-sm"
              >
                {Object.entries(STATUS_META).map(([v, meta]) => (
                  <option key={v} value={v}>{meta.label}</option>
                ))}
              </select>
              <span className="text-xs text-gray-400">（Admin 可自由更改）</span>
            </>
          ) : app.status === 'completed' ? (
            <>
              <span
                className="rounded px-2 py-0.5 text-xs font-medium text-white"
                style={{ background: STATUS_META[app.status]?.color }}
              >
                🔒 {app.status_display}
              </span>
              <span className="text-xs text-gray-400">（已完成，鎖定，只有 Admin 可修改）</span>
            </>
          ) : (
            <>
              <select
                value={app.status}
                onChange={(e) => changeStatus(e.target.value)}
                className="rounded border border-gray-300 px-2 py-1 text-sm"
              >
                {Object.entries(STATUS_META).map(([v, meta]) => (
                  <option key={v} value={v}>{meta.label}</option>
                ))}
              </select>
              <span className="text-xs text-gray-400">（點選即改）</span>
            </>
          )}
        </div>


        {/* Staff 流程按鈕（Admin 也可用） */}
        <div className="mt-3 flex gap-2">
          {app.status === 'pending_contact' && (
            <button
              onClick={() => run(() => axios.post(`/api/applications/${id}/contact/`), '已標記為已聯繫')}
              className="rounded bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600"
            >
              📞 聯繫客人（記錄時間）
            </button>
          )}
          {app.status === 'contacted' && (
            <>
              <button
                onClick={() => run(() => axios.post(`/api/applications/${id}/complete/`), '已標記為已完成')}
                className="rounded bg-emerald-500 px-3 py-1.5 text-sm text-white hover:bg-emerald-600"
              >
                ✅ 標記完成（記錄時間）
              </button>
              <button
                onClick={() => run(() => axios.post(`/api/applications/${id}/not-accepted/`), '已標記未採納')}
                className="rounded bg-gray-400 px-3 py-1.5 text-sm text-white hover:bg-gray-500"
              >
                ❌ 標記未採納
              </button>
            </>
          )}
        </div>

        {/* 負責人 */}
        {/* <div className="mt-4 flex items-center gap-2">
          <span className={labelClass}>負責 Staff：</span>
          <select
            value={app.assigned_to || ''}
            onChange={(e) => assignTo(e.target.value)}
            className="rounded border border-gray-300 px-2 py-1 text-sm"
          >
            <option value="">未指派</option>
            {staffList.map((s) => (
              <option key={s.id} value={s.id}>{s.username}</option>
            ))}
          </select>
        </div> */}

        {/* 找數狀態：只有 Admin 可見 */}
        {app.status === 'completed' && user?.is_superuser && (
          <div className="mt-4 flex items-center gap-2">
            <span className={labelClass}>找數狀態：</span>
            <select
              value={app.payment_status || 'unpaid'}
              onChange={(e) => changePayment(e.target.value)}
              className="rounded border border-gray-300 px-2 py-1 text-sm"
            >
              <option value="unpaid">未找數</option>
              <option value="paid">已找數</option>
            </select>
          </div>
        )}

      </section>

      {/* ── ③ 內部補充資料（客人看不到） ── */}
      <section className={sectionClass}>
        <h2 className={sectionTitle}>📝 內部補充資料</h2>
        <form onSubmit={saveDetail}>
          <label className={labelClass}>服務類型</label>
          <select
            value={detailForm.service_type || ''}
            onChange={(e) => setDetailForm({ ...detailForm, service_type: e.target.value })}
            className={inputClass}
          >
            <option value="">未指定</option>
            {SERVICE_TYPES.map(([v, label]) => (
              <option key={v} value={v}>{label}</option>
            ))}
          </select>

          <label className={labelClass}>詳細地址（大廈／樓層／單位）</label>
          <input
            value={detailForm.detailed_address || ''}
            onChange={(e) => setDetailForm({ ...detailForm, detailed_address: e.target.value })}
            className={inputClass}
          />

          <label className={labelClass}>清潔範圍（廚房／浴室／全屋…）</label>
          <textarea
            rows={2}
            value={detailForm.cleaning_scope || ''}
            onChange={(e) => setDetailForm({ ...detailForm, cleaning_scope: e.target.value })}
            className={inputClass}
          />

          <label className={labelClass}>進入方式／鎖匙／密碼</label>
          <input
            value={detailForm.access_info || ''}
            onChange={(e) => setDetailForm({ ...detailForm, access_info: e.target.value })}
            className={inputClass}
          />

          <label className={labelClass}>內部備註</label>
          <textarea
            rows={2}
            value={detailForm.internal_notes || ''}
            onChange={(e) => setDetailForm({ ...detailForm, internal_notes: e.target.value })}
            className={inputClass}
          />

          {detail?.updated_by_name && (
            <p className="mb-2 text-xs text-gray-400">
              最後更新：{detail.updated_by_name}（{new Date(detail.updated_at).toLocaleString()}）
            </p>
          )}

          <button
            type="submit"
            className="rounded bg-teal-600 px-4 py-2 text-sm text-white hover:bg-teal-700"
          >
            儲存補充資料
          </button>

          {/* ★ 按鈕下方的提示：綠色成功 / 紅色失敗，5 秒自動消失 */}
          {detailMsg && (
            <p
              className={`mt-2 text-sm font-medium ${
                detailMsg.type === 'success' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {detailMsg.type === 'success' ? '✓ ' : '✗ '}{detailMsg.text}
            </p>
          )}
        </form>
      </section>

      {/* ── ④ 跟進紀錄（useQuery 即時更新） ── */}
      <section className={sectionClass}>
        <h2 className={sectionTitle}>✍️ 跟進紀錄</h2>

        <div className="mb-3 flex gap-2">
          <button
            onClick={() => addLog('contact', '再次聯繫客人')}
            className="rounded bg-blue-500 px-3 py-1.5 text-sm text-white hover:bg-blue-600"
          >
            📞 再次聯繫
          </button>
          <button
            onClick={() => addLog('quote_call', '進行報價通話')}
            className="rounded bg-indigo-500 px-3 py-1.5 text-sm text-white hover:bg-indigo-600"
          >
            💰 報價通話
          </button>
        </div>

        <form onSubmit={submitLog} className="mb-4 flex gap-2">
          <input
            placeholder="新增備註…"
            value={logNote}
            onChange={(e) => setLogNote(e.target.value)}
            className="flex-1 rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <button
            type="submit"
            className="rounded bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-800"
          >
            記錄
          </button>
        </form>

        {/* ★ 用 logs（獨立 useQuery）取代 app.logs */}
        <ul className="space-y-2 text-sm">
          {logs.length === 0 && <li className="text-gray-400">（暫無紀錄）</li>}
          {logs.map((log) => (
            <li key={log.id} className="rounded bg-gray-50 px-3 py-2">
              <span className="text-xs text-gray-400">
                {new Date(log.created_at).toLocaleString()}
              </span>
              {' '}<strong>{log.user_name}</strong>
              {' '}· {log.action_display}：{log.note}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
