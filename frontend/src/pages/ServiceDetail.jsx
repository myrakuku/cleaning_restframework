import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CircleCheck, ArrowRight, Play, ChevronRight, X } from 'lucide-react'
import { getPlanById, SERVICE_PLANS } from '../data/serviceData'
import VideoModal from '../components/VideoModal'

export default function ServiceDetail() {
  const { id } = useParams()
  const plan = getPlanById(id)

  // 彈出視窗狀態，本機影片結構 { src, thumb, title }
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(() => {
    if (plan) {
      document.title = `${plan.title}｜寶保清潔工程有限公司 BAOBAO CLEANING`
    }
  }, [plan])

  // 找不到方案時顯示提示
  if (!plan) {
    return (
      <div className="py-24 text-center max-w-7xl mx-auto px-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">找不到此清潔方案</h1>
        <p className="text-sm text-gray-600 mb-8">你可能輸入了一個無效的連結。</p>
        <Link
          to="/service"
          className="inline-block bg-green-600 text-white px-8 py-3 rounded-md text-sm hover:bg-green-700 transition"
        >
          返回服務項目
        </Link>
      </div>
    )
  }

  return (
    <div className="font-sans text-gray-700">
      {/* ========== 頁面標題區 ========== */}
      <section className="relative h-[300px] md:h-[340px] w-full overflow-hidden">
        <img
          src={plan.img}
          alt={plan.alt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-center">
          {/* 麵包屑 */}
          <nav className="flex items-center gap-1.5 text-white/80 text-sm font-light mb-3" aria-label="麵包屑">
            <Link to="/" className="hover:text-white">首頁</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/service" className="hover:text-white">服務項目</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">{plan.title}</span>
          </nav>
          <h1 className="text-white text-[30px] md:text-[40px] font-bold leading-tight">
            {plan.title}
          </h1>
          <p className="text-white/90 text-base md:text-lg mt-3 max-w-2xl font-light leading-relaxed">
            {plan.desc}
          </p>
        </div>
      </section>

      {/* ========== 方案簡介 + 特色 ========== */}
      <section className="py-14 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* 左側：文字介紹 */}
          <div>
            <p className="text-sm text-green-700 mb-2">{plan.en}</p>
            <h2 className="text-[26px] font-bold text-gray-900 mb-4">關於{plan.title}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{plan.intro}</p>

            {/* 特色列表 */}
            <div className="grid sm:grid-cols-2 gap-2 mb-8">
              {plan.features.map((f) => (
                <div key={f} className="flex items-center gap-2 bg-gray-50 py-2.5 px-3 rounded">
                  <CircleCheck className="w-4 h-4 text-green-600 shrink-0" />
                  <span className="text-sm text-gray-700">{f}</span>
                </div>
              ))}
            </div>

            <Link
              to="/apply"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-7 py-3 rounded-md text-sm hover:bg-green-700 transition"
            >
              立即索取報價 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 右側：服務內容清單 */}
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">服務內容包括</h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {plan.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                  <CircleCheck className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-gray-100 pt-6">
              <p className="text-xs text-gray-500 mb-4">
                以上為一般服務範圍，實際可按你的場所面積及需要度身定制。歡迎填寫報價表格，我們會盡快聯絡你。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 圖片集 ========== */}
      <section className="py-10 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-[24px] text-gray-700">Gallery</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">服務圖片</h3>
          <hr className="border-gray-300"></hr>
        </div>

        {plan.images && plan.images.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {plan.images.map((img, i) => (
              <div
                key={i}
                className={`rounded-xl overflow-hidden ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full min-h-[160px] md:min-h-[220px] object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm">將會陸續加入...</p>
        )}
      </section>

      {/* ========== 本機影片區 ========== */}
      <section className="py-14 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-[24px] text-gray-700">Videos</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">服務影片</h3>
          <p className="text-sm text-gray-600 mb-3">
            點擊以下縮圖即可在彈出視窗觀看
          </p>
          <hr className="border-gray-300"></hr>
        </div>

        {plan.videos && plan.videos.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {plan.videos.map((v, idx) => (
              <button
                key={idx}
                onClick={() => setActiveVideo(v)}
                className="group text-left bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                aria-label={`播放影片：${v.title}`}
              >
                <div className="relative h-[170px] overflow-hidden">
                  <img
                    src={v.thumb}
                    alt={v.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-green-600/90 flex items-center justify-center group-hover:bg-green-600 transition-colors shadow-lg">
                      <Play className="w-6 h-6 text-white fill-white" />
                    </span>
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-800 text-sm mb-1">{v.title}</h4>
                  <p className="text-xs text-gray-500">點擊彈窗播放</p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm">將會陸續加入...</p>
        )}
      </section>

      {/* ========== 其他方案 ========== */}
      <section className="py-14 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-[24px] text-gray-700">More Services</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">其他清潔方案</h3>
          <hr className="border-gray-300"></hr>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {getOtherPlans(plan.id).map((p) => (
            <Link
              key={p.id}
              to={`/service/${p.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                className="w-full h-[150px] object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5">
                <h4 className="font-semibold text-gray-800 mb-2">{p.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed mb-3 line-clamp-2">{p.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs text-green-700">
                  了解更多 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center bg-gray-50 rounded-xl py-14 px-8">
          <h2 className="text-[28px] font-bold text-gray-900 mb-4">
            需要{plan.title}？
          </h2>
          <p className="text-gray-600 text-sm md:text-base mb-8 max-w-xl mx-auto">
            立即聯絡我們，取得免費報價。最快翌日可安排服務，香港各區均可。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/apply"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-md text-sm hover:bg-green-700 transition"
            >
              立即報價
            </Link>
            <Link
              to="/case"
              className="inline-block border-2 border-green-600 text-green-700 px-8 py-3 rounded-md text-sm hover:bg-green-50 transition"
            >
              查看案例
            </Link>
          </div>
        </div>
      </section>

      {/* 本機影片彈窗 */}
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  )
}

// 取得「其他方案」（排除目前方案）
function getOtherPlans(currentId) {
  return SERVICE_PLANS.filter((p) => p.id !== currentId).slice(0, 3)
}
