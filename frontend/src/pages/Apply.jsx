import { useState } from 'react'
import axios from '../axios'
import { FaCheckCircle } from 'react-icons/fa'

const DISTRICTS = [
  '中西區','灣仔區','東區','南區','油尖旺區','深水埗區','九龍城區',
  '黃大仙區','觀塘區','荃灣區','葵青區','屯門區','元朗區','北區',
  '大埔區','沙田區','西貢區','離島區'
]

export default function Apply() {
  const [form, setForm] = useState({})
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/applications/', form)
      setDone(true)
    } catch {
      setErr('提交失敗，請檢查資料')
    }
  }

  // 重置頁面：清空表單、回到輸入狀態
  const resetPage = () => {
    setForm({})
    setDone(false)
    setErr('')
  }

  if (done) {
    return (
      <div className="py-20 text-center">
        <h2 className="mt-20 text-xl font-light text-gray-700 flex items-center justify-center gap-2">
          <FaCheckCircle className="text-green-500" size={22} />
          申請已送出！我們會盡快聯絡你。
        </h2>
        {/* 新增重新整理 / 再申請按鈕 */}
        <button
          onClick={resetPage}
          className="mt-6 px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded text-gray-800 transition-colors"
        >
          重新填寫申請
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 md:py-16 font-[Inter]">
      {/* 雙欄布局：手機上下堆疊，md以上左右並排 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">

        {/* ========== 左邊：申請表單 ========== */}
        <form onSubmit={submit} className="space-y-5">
          <div>
            <h2 className="text-xl font-light text-gray-700 mb-6">Contact info</h2>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">公司 / 機構名稱</label>
            <input
              value={form.company || ''}
              onChange={set('company')}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#88C520] focus:ring-1 focus:ring-[#88C520] transition"
            />
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">電郵</label>
            <input
              type="email"
              value={form.email || ''}
              onChange={set('email')}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#88C520] focus:ring-1 focus:ring-[#88C520] transition"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">稱呼 *</label>
            <input
              required
              value={form.salutation || ''}
              onChange={set('salutation')}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#88C520] focus:ring-1 focus:ring-[#88C520] transition"
            />
          </div>

          

          <div>
            <label className="block text-sm text-gray-600 mb-1">聯絡電話 *</label>
            <input
              required
              value={form.phone || ''}
              onChange={set('phone')}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#88C520] focus:ring-1 focus:ring-[#88C520] transition"
            />
          </div>

          {/* <div>
            <label className="block text-sm text-gray-600 mb-1">WhatsApp</label>
            <input
              value={form.whatsapp || ''}
              onChange={set('whatsapp')}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#88C520] focus:ring-1 focus:ring-[#88C520] transition"
            />
          </div> */}

          <div>
            <label className="block text-sm text-gray-600 mb-1">地區 *</label>
            <select
              required
              value={form.district || ''}
              onChange={set('district')}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-white outline-none focus:border-[#88C520] focus:ring-1 focus:ring-[#88C520] transition"
            >
              <option value="">請選擇地區</option>
              {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">尺數 *</label>
            <input
              required
              type="number"
              value={form.square_feet || ''}
              onChange={set('square_feet')}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#88C520] focus:ring-1 focus:ring-[#88C520] transition"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">備註</label>
            <textarea
              value={form.remark || ''}
              onChange={set('remark')}
              rows={5}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#88C520] focus:ring-1 focus:ring-[#88C520] transition resize-none"
            />
          </div>

          {err && <p className="text-red-500 text-sm">{err}</p>}

          <button
            type="submit"
            className="rounded-lg bg-[#4472b0] text-white px-6 py-2.5 hover:opacity-90 transition"
          >
            發送申請
          </button>
        </form>

        {/* ========== 右邊：聯絡資訊 + Google Map ========== */}
        <div className="bg-white border border-gray-200 shadow-md p-8 rounded-sm">
          <h2 className="text-xl font-light text-gray-700 mb-6">聯絡我們</h2>

          <div className="space-y-2 text-gray-600 font-light mb-8">
            <p>寶保清潔工程公司</p>
            <p>Popo Cleaning Engineering Company</p>
            <p>九龍長沙灣副食品批發市場A30號2樓全層</p>
            <p>6926 1439</p>
            <p>popocec2024@gmail.com</p>
          </div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.7308240762004!2d114.14825137549599!3d22.326017641962434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x340400aeda4aa7eb%3A0x1807925e945db0f9!2z6ZW35rKZ54Gj5Ymv6aOf5ZOB5om555m85biC5aC0!5e0!3m2!1szh-TW!2shk!4v1787132120459!5m2!1szh-TW!2shk"
            width="100%"
            height="320"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </div>
  )
}
