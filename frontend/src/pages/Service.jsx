import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, ArrowRight } from 'lucide-react'

// 六大清潔方案資料（與詳細頁共用）
import { SERVICE_PLANS } from '../data/serviceData'

// 生成的真實清潔照片（無人臉）
import heroImg from '../assets/jobcase/heroimg.jpg'
import processImg1 from '../assets/scenario/quotation.jpg'
import processImg2 from '../assets/generated/result-interior.jpg'
import processImg3 from '../assets/generated/equipment-vacuum.jpg'
import ctaImg from '../assets/generated/result-office2.jpg'

const PROCESS = [
  {
    img: processImg1,
    title: '查詢及報價',
    desc: '填寫網上報價表格，我們會盡快聯絡你了解清潔需求。',
  },
  {
    img: processImg2,
    title: '現場評估',
    desc: '按需要安排現場視察，確認面積、範圍及特別要求。',
  },
  {
    img: processImg3,
    title: '安排服務',
    desc: '最快翌日安排專業清潔團隊上門，提供標準清潔作業。',
  },
  {
    img: ctaImg,
    title: '品質檢查',
    desc: '完成後進行品質檢查，確保清潔及消毒效果令你滿意。',
  },
]

export default function Service() {
  useEffect(() => {
    document.title =
      '服務項目｜辦公室・診所・商鋪・學校・家居清潔方案｜寶保清潔工程有限公司'
  }, [])

  return (
    <div className="font-sans text-gray-700">
      {/* ========== 頁面標題區 ========== */}
      <section className="relative h-[280px] md:h-[320px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="寶保清潔工程有限公司服務項目：專業清潔及消毒服務"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-center">
          <h1 className="text-white text-[32px] md:text-[40px] font-bold leading-tight">
            服務項目
          </h1>
          <p className="text-white/90 text-base md:text-lg mt-3 max-w-2xl font-light leading-relaxed">
            六大清潔方案：辦公室、西醫診所、中醫診所、商鋪、學校及一般家居。
            <br className="hidden md:block" />
            採用優質清潔劑與醫療級消毒程序，為不同場所度身定制清潔服務。
          </p>
        </div>
      </section>

      {/* ========== 六大清潔方案 ========== */}
      <section className="py-14 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[24px] text-gray-700">Our Services</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">六大清潔方案</h3>
          <p className="text-sm text-gray-600 mb-3">
            無論是商業場所或家居環境，我們都提供度身定制的專業清潔及消毒方案，價格公道，最快翌日可安排服務。點擊「了解更多」查看每個方案的詳細內容、圖片及影片。
          </p>
          <hr className="border-gray-300"></hr>
        </div>

        <div className="space-y-12">
          {SERVICE_PLANS.map((plan) => (
            <div
              key={plan.id}
              id={plan.id}
              className="grid lg:grid-cols-2 gap-8 items-center scroll-mt-24"
            >
              {/* 圖片 */}
              <Link to={`/service/${plan.id}`} className="block group">
                <img
                  src={plan.img}
                  alt={plan.alt}
                  className="w-full h-[260px] object-cover rounded-md group-hover:opacity-90 transition"
                />
              </Link>

              {/* 內容 */}
              <div>
                <p className="text-xs text-green-700 uppercase tracking-wider mb-1">{plan.en}</p>
                <h4 className="text-2xl font-semibold text-gray-800 mb-3">{plan.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-5">{plan.desc}</p>

                {/* 特色 */}
                <div className="grid sm:grid-cols-2 gap-2 mb-5">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 bg-gray-50 py-2 px-3 rounded">
                      <CircleCheck className="w-4 h-4 text-green-600 shrink-0" />
                      <span className="text-sm text-gray-700">{f}</span>
                    </div>
                  ))}
                </div>

                {/* 服務內容清單 */}
                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 mb-6">
                  {plan.items.map((item) => (
                    <li key={item} className="text-xs text-gray-600 flex items-start gap-1.5">
                      <span className="text-green-600 mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/service/${plan.id}`}
                    className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-2.5 rounded-md text-sm hover:bg-green-700 transition"
                  >
                    了解更多 <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/apply"
                    className="inline-flex items-center gap-2 border-2 border-green-600 text-green-700 px-6 py-2.5 rounded-md text-sm hover:bg-green-50 transition"
                  >
                    索取報價
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== 服務流程 ========== */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[24px] text-gray-700">How It Works</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">簡單四步，輕鬆享受專業清潔</h3>
          <hr className="border-gray-300"></hr>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS.map((step, i) => (
            <div key={step.title} className="text-center">
              <div className="relative mb-4">
                <img
                  src={step.img}
                  alt={`服務流程第${i + 1}步：${step.title}`}
                  className="w-full h-[160px] object-cover rounded-md"
                />
                <span className="absolute -top-3 -left-3 w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">{step.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== CTA 區塊 ========== */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-xl">
          <img
            src={ctaImg}
            alt="乾淨整潔的辦公室環境，等待專業清潔服務"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-green-900/70" aria-hidden="true"></div>
          <div className="relative z-10 py-16 px-8 text-center">
            <h2 className="text-white text-[28px] md:text-[32px] font-bold mb-3">
              需要專業清潔服務？立即向我們索取報價
            </h2>
            <p className="text-white/90 text-sm md:text-base font-light mb-8 max-w-xl mx-auto">
              填寫簡單表格，最快翌日可安排服務。香港各區辦公室、診所、商鋪、學校及家居清潔均可。
            </p>
            <Link
              to="/apply"
              className="inline-block bg-white text-green-700 px-10 py-3 rounded-full font-semibold hover:bg-green-50 transition"
            >
              歡迎向我們索取報價
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
