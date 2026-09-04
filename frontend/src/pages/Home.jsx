import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'

// 服務對象圖片（來自 src/assets/homepage）
import officeImg from '../assets/homepage/office.jpeg'
import wclinicImg from '../assets/homepage/Wclinic.jpg'
import cclinicImg from '../assets/homepage/Cclinic.jpeg'
import shopImg from '../assets/homepage/clean.jpeg'
import schoolImg from '../assets/homepage/school.jpeg'
import houseImg from '../assets/homepage/hourse.jpeg'

// 生成的真實清潔照片（無人臉，Unsplash 免費授權）
import heroImg from '../assets/jobcase/heroimg.jpg'
import qualityImg from '../assets/scenario/clinic_cleaning_service_1.jpg'
import qualityImg2 from '../assets/scenario/office_cleaning_service_1.jpg'
import blogImg1 from '../assets/generated/action-kitchen.jpg'
import blogImg2 from '../assets/generated/equipment-tools.jpg'
import blogImg3 from '../assets/generated/result-interior.jpg'
import welcomeImg1 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_3.jpeg'
import welcomeImg2 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_4.jpeg'


export default function Home() {
  useEffect(() => {
    document.title =
      '寶保清潔工程有限公司 BAOBAO CLEANING｜香港辦公室・診所・商鋪・學校・家居專業清潔服務'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        '寶保清潔工程有限公司為香港提供辦公室、西醫診所、中醫診所、商鋪、學校及一般家居專業清潔與消毒服務。採用優質清潔劑及醫療級消毒程序，價格公道，最快翌日可安排服務。'
      )
    }
  }, [])

  return (
    <div className="font-sans text-gray-700">
      {/* ========== Hero 主視覺（真實清潔照片） ========== */}
      <section className="relative h-[420px] md:h-[500px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="專業清潔服務：使用優質清潔劑清潔及消毒辦公桌面"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" aria-hidden="true"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-center">
          <p className="text-green-300 text-sm font-light mb-3 tracking-wide">
            香港專業清潔服務公司 BAOBAO CLEANING
          </p>
          <h1 className="text-white text-[32px] md:text-[44px] font-bold leading-tight max-w-2xl">
            辦公室・診所・商鋪・學校・家居
            <br />
            一站式專業清潔消毒服務
          </h1>
          <p className="text-white/90 text-base md:text-lg mt-4 max-w-xl font-light leading-relaxed">
            採用優質清潔劑與醫療級消毒程序，符合感染控制指引，價格公道合理，最快翌日可安排服務。
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/apply"
              className="bg-green-600 text-white px-8 py-3 rounded-md text-sm hover:bg-green-700 transition"
            >
              立即索取報價
            </Link>
            <Link
              to="/service"
              className="border-2 border-white text-white px-8 py-3 rounded-md text-sm hover:bg-white/10 transition"
            >
              瀏覽服務項目
            </Link>
          </div>
        </div>
      </section>

      {/* ========== Our Services 服務對象區塊 ========== */}
      <section className="py-14 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-[24px] text-gray-700">Our Services</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">服務對象</h3>
          <p className="text-sm text-gray-600 mb-3">
            寶保清潔工程有限公司為不同場所提供專業清潔及消毒服務，包括辦公室、西醫診所、中醫診所、商鋪、學校及一般家居，並可按需要定制清潔方案。
          </p>
          <hr className="border-gray-300"></hr>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 辦公室清潔方案 */}
          <div>
            <img
              src={officeImg}
              alt="辦公室清潔方案：寫字樓日常清潔、地毯吸塵及消毒服務"
              className="w-full h-[160px] object-cover rounded-md mb-5"
            />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">辦公室清潔方案</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              清潔不影響辦公運作、採用優質清潔劑、定期深層清潔
            </p>
            <p className="text-xs text-gray-500 mb-4">每日辦公室清潔、垃圾處理、地毯吸塵、茶水間消毒</p>
            <Link
              to="/service/office"
              className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full hover:bg-gray-200 transition"
            >
              更多
            </Link>
          </div>

          {/* 西醫診所清潔方案 */}
          <div>
            <img
              src={wclinicImg}
              alt="西醫診所清潔方案：醫療級消毒、候診區清潔及感染控制"
              className="w-full h-[160px] object-cover rounded-md mb-5"
            />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">西醫診所清潔方案</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              符合感染控制指引、診所儀器表面消毒、候診椅清潔
            </p>
            <p className="text-xs text-gray-500 mb-4">醫療級消毒、候診區清潔、醫療廢物處理</p>
            <Link
              to="/service/westclinic"
              className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full hover:bg-gray-200 transition"
            >
              更多
            </Link>
          </div>

          {/* 中醫診所清潔方案 */}
          <div>
            <img
              src={cclinicImg}
              alt="中醫診所清潔方案：診症室及治療區消毒、環境衛生管理"
              className="w-full h-[160px] object-cover rounded-md mb-5"
            />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">中醫診所清潔方案</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              符合感染控制指引、治療床及儀器表面消毒、候診椅清潔
            </p>
            <p className="text-xs text-gray-500 mb-4">醫療級消毒、候診區清潔、醫療廢物處理</p>
            <Link
              to="/service/tcmclinic"
              className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full hover:bg-gray-200 transition"
            >
              更多
            </Link>
          </div>

          {/* 商鋪清潔方案 */}
          <div>
            <img
              src={shopImg}
              alt="商鋪清潔方案：店面前場清潔、櫥窗抹拭及地板拋光"
              className="w-full h-[160px] object-cover rounded-md mb-5"
            />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">商鋪清潔方案</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              開舖前清潔、入口地氈清潔、洗手間衛生管理
            </p>
            <p className="text-xs text-gray-500 mb-4">店面前場清潔、櫥窗抹拭、地板拋光</p>
            <Link
              to="/service/shop"
              className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full hover:bg-gray-200 transition"
            >
              更多
            </Link>
          </div>

          {/* 學校清潔方案 */}
          <div>
            <img
              src={schoolImg}
              alt="學校清潔方案：課室、禮堂及洗手間清潔消毒，流感季節加強防護"
              className="w-full h-[160px] object-cover rounded-md mb-5"
            />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">學校清潔方案</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              流感季節加強消毒、Covid‑19 防護清潔、課室白板清潔、地面打蠟
            </p>
            <p className="text-xs text-gray-500 mb-4">課室、禮堂、操場、廁所日常清潔及消毒</p>
            <Link
              to="/service/school"
              className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full hover:bg-gray-200 transition"
            >
              更多
            </Link>
          </div>

          {/* 一般家居清潔方案 */}
          <div>
            <img
              src={houseImg}
              alt="一般家居清潔方案：住宅深層清潔、廚房浴室消毒及裝修後清潔"
              className="w-full h-[160px] object-cover rounded-md mb-5"
            />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">一般家居清潔方案</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              全屋深層清潔、廚房浴室消毒、傢俬除塵及地板清潔
            </p>
            <p className="text-xs text-gray-500 mb-4">單次或定期家居清潔、裝修後大掃除、窗戶玻璃清潔</p>
            <Link
              to="/service/home"
              className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full hover:bg-gray-200 transition"
            >
              更多
            </Link>
          </div>
        </div>

        {/* 報價按鈕 */}
        <div className="text-center mt-14">
          <Link
            to="/apply"
            className="inline-block border-2 border-green-600 text-green-700 px-10 py-3 rounded-full hover:bg-green-50 transition"
          >
            歡迎向我們索取報價
          </Link>
        </div>
      </section>

      {/* ========== 歡迎光臨 / 特色區塊 ========== */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左側重疊圖片 */}
          <div className="relative h-[420px]">
            {/* 大圖 綠色邊框 */}
            <img
              src={welcomeImg1}
              alt="專業清潔人員拖地清潔地面"
              className="absolute top-0 left-0 w-[78%] h-[360px] object-cover rounded-xl border-4 border-green-500"
            />
            {/* 小重疊圖 */}
            <img
              src={welcomeImg2}
              alt="清潔消毒後的整潔浴室"
              className="absolute bottom-0 right-0 w-[55%] h-[260px] object-cover rounded-xl border-4 border-white shadow-md"
            />
          </div>

          {/* 右側內容 */}
          <div>
            <h1 className="text-[40px] font-bold text-gray-900 leading-tight mb-5">
              
              <br />
              寶保清潔工程有限公司
            </h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              讓你的空間煥然一新！我們是專業可靠的香港清潔服務公司，為住宅及商業客戶（辦公室、診所、商鋪、學校）提供高水準的清潔及消毒解決方案，保證令你滿意。
            </p>

            {/* 兩欄特性列表 */}
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              <div className="flex items-center gap-2 bg-gray-50 py-2 px-3 rounded">
                <CircleCheck className="w-5 h-5 text-green-600" />
                <span>經過篩選的專業人員</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 py-2 px-3 rounded">
                <CircleCheck className="w-5 h-5 text-green-600" />
                <span>價格實惠</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 py-2 px-3 rounded">
                <CircleCheck className="w-5 h-5 text-green-600" />
                <span>最快翌日可安排服務</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 py-2 px-3 rounded">
                <CircleCheck className="w-5 h-5 text-green-600" />
                <span>標準清潔作業</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 py-2 px-3 rounded">
                <CircleCheck className="w-5 h-5 text-green-600" />
                <span>優質清潔劑</span>
              </div>
            </div>

            {/* 按鈕 */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="/apply"
                className="inline-block bg-green-600 text-white px-6 py-2 rounded-md text-sm hover:bg-green-700 transition"
              >
                立即預約
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 高品質服務區塊 ========== */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* 左側文字 */}
          <div>
            <p className="text-sm text-green-700 mb-2">實惠的清潔方案</p>
            <h2 className="text-[32px] font-bold text-gray-900 mb-4">
              優質貼心服務，價格公道合理
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              我們提供全面的商業及家居清潔服務，可按照您的需求量身定制，涵蓋辦公室、診所、商鋪、學校及住宅的日常清潔、消毒與深層清潔項目。
            </p>
            <Link
              to="/apply"
              className="inline-block bg-green-600 text-white px-7 py-3 rounded-md hover:bg-green-700 transition"
            >
              索取報價
            </Link>
          </div>
          {/* 右側重疊圖片 */}
          <div className="relative h-[320px]">
            <img
              src={qualityImg}
              alt="清潔消毒後的明亮家居客廳"
              className="absolute top-0 right-0 w-[75%] h-[220px] object-cover rounded-xl border-4 border-green-500"
            />
            <img
              src={qualityImg2}
              alt="乾淨整潔的辦公室環境"
              className="absolute bottom-0 left-0 w-[60%] h-[200px] object-cover rounded-xl border-4 border-white"
            />
          </div>
        </div>
      </section>

      {/* ========== 清潔小知識實用貼士區塊 ========== */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 mb-10 items-end">
            <div>
              <h2 className="text-[32px] font-bold text-gray-900">清潔服務 3 大優點</h2>
              <hr className="border-gray-300 mt-3"></hr>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">打造舒適環境</h4>
              <p className="text-sm text-gray-600">
                維持診所、辦公室、家居、店鋪衛生環境。
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 清潔知識卡片 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <img
                src={blogImg1}
                alt="環保清潔：使用優質清潔劑打造綠色居家環境"
                className="w-full h-[220px] object-cover"
              />
              <div className="p-6 text-center">
                <h4 className="font-semibold text-gray-800 mb-3">節省人力時間</h4>
                <p className="text-xs text-gray-600 mb-4">
                  專業工具配合日常簡易保養指引，深度清潔，不用佔用你時間處理清潔工作。
                </p>
              </div>
            </div>

            {/* 清潔知識卡片 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <img
                src={blogImg2}
                alt="專業清潔工具與器材，維持家居整潔"
                className="w-full h-[220px] object-cover"
              />
              <div className="p-6 text-center">
                <h4 className="font-semibold text-gray-800 mb-3">專業工具處理死角污漬</h4>
                <p className="text-xs text-gray-600 mb-4">
                  高效處理地面、陳列區污漬，維持乾淨亮麗形象
                </p>
              </div>
            </div>

            {/* 清潔知識卡片 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <img
                src={blogImg3}
                alt="定期專業清潔改善室內空氣品質的現代家居"
                className="w-full h-[220px] object-cover"
              />
              <div className="p-6 text-center">
                <h4 className="font-semibold text-gray-800 mb-3">優化室內空氣減少致病源</h4>
                <p className="text-xs text-gray-600 mb-4">
                  清除積塵、霉菌及致敏源，有效提升家居與辦公室室內空氣質素。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  )
}
