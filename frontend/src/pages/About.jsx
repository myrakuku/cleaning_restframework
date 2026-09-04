import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, Leaf, ShieldCheck, Clock, BadgeDollarSign, Users } from 'lucide-react'

// 生成的真實照片（無人臉）
import heroImg from '../assets/jobcase/heroimg.jpg'
import teamImg1 from '../assets/generated/equipment-supplies.jpg'
import teamImg2 from '../assets/generated/action-kitchen.jpg'
import teamImg3 from '../assets/generated/equipment-tools.jpg'
import storyImg1 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_1.jpg'
import storyImg2 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_2.jpg'

const VALUES = [
  {
    icon: Leaf,
    title: '專業潔淨',
    desc: '採用優質清潔藥水，徹底去除污漬細菌，打造乾淨透亮、安心衛生的環境。',
  },
  {
    icon: ShieldCheck,
    title: '醫療級消毒',
    desc: '診所及醫療場所採用符合感染控制指引的消毒程序。',
  },
  {
    icon: Clock,
    title: '翌日可安排',
    desc: '彈性安排服務時間，最快翌日即可上門提供清潔服務。',
  },
  {
    icon: BadgeDollarSign,
    title: '價格公道',
    desc: '透明報價，價格公道合理，沒有隱藏收費。',
  },
  {
    icon: Users,
    title: '專業團隊',
    desc: '經過篩選及培訓的專業清潔人員，服務態度良好。',
  },
  {
    icon: CircleCheck,
    title: '品質保證',
    desc: '標準清潔作業流程，完成後進行品質檢查，確保滿意。',
  },
]

const TEAM = [
  {
    img: teamImg1,
    name: '清潔團隊',
    role: '專業清潔人員',
    desc: '經過嚴格篩選及培訓，配備專業清潔器材。',
  },
  {
    img: teamImg2,
    name: '消毒專員',
    role: '消毒及深層清潔',
    desc: '熟悉醫療級消毒程序，專責診所及學校消毒服務。',
  },
  {
    img: teamImg3,
    name: '器材及品質管理',
    role: '品質檢查',
    desc: '管理清潔器材及用品，確保每次服務品質一致。',
  },
]

export default function About() {
  useEffect(() => {
    document.title =
      '關於我們｜寶保清潔工程有限公司 BAOBAO CLEANING｜香港專業清潔服務團隊'
  }, [])

  return (
    <div className="font-sans text-gray-700">
      {/* ========== 頁面標題區 ========== */}
      <section className="relative h-[280px] md:h-[320px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="寶保清潔工程有限公司：香港專業清潔服務團隊"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-center">
          <h1 className="text-white text-[32px] md:text-[40px] font-bold leading-tight">
            關於我們
          </h1>
          <p className="text-white/90 text-base md:text-lg mt-3 max-w-2xl font-light leading-relaxed">
            寶保清潔工程有限公司（BAOBAO CLEANING ENGINEERING CO., LTD）是香港專業清潔服務公司，
            <br className="hidden md:block" />
            為商業及住宅客戶提供高水準的清潔與消毒服務。
          </p>
        </div>
      </section>

      {/* ========== 公司簡介 ========== */}
      <section className="py-14 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* 左側文字 */}
          <div>
            <p className="text-sm text-green-700 mb-2">About BAOBAO CLEANING</p>
            <h2 className="text-[32px] font-bold text-gray-900 mb-4">
              用心清潔，專業服務
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              寶保清潔工程有限公司專注於為香港各類場所提供專業清潔及消毒服務，服務對象包括辦公室、西醫診所、中醫診所、商鋪、學校及一般家居。
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              我們相信乾淨整潔的環境是健康與形象的重要基礎。因此，我們採用優質清潔藥水及專業消毒程序，配合標準化清潔作業流程，細心處理每一處細節，確保每次上門服務都達到整潔透亮、衛生安心的高品質標準。
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              無論是定期清潔、深層清潔，還是裝修後大掃除，我們都能按照您的需求度身定制方案，價格公道，最快翌日可安排服務。
            </p>
            <Link
              to="/apply"
              className="inline-block bg-green-600 text-white px-7 py-3 rounded-md hover:bg-green-700 transition"
            >
              聯絡我們索取報價
            </Link>
          </div>

          {/* 右側重疊圖片 */}
          <div className="relative h-[380px]">
            <img
              src={storyImg1}
              alt="寶保清潔工程有限公司清潔服務成果：明亮整潔的客廳"
              className="absolute top-0 right-0 w-[75%] h-[260px] object-cover rounded-xl border-4 border-green-500"
            />
            <img
              src={storyImg2}
              alt="寶保清潔工程有限公司辦公室清潔成果"
              className="absolute bottom-0 left-0 w-[60%] h-[220px] object-cover rounded-xl border-4 border-white shadow-md"
            />
          </div>
        </div>
      </section>

      {/* ========== 公司理念 / 價值 ========== */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-[24px] text-gray-700">Our Values</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">我們的服務承諾</h3>
          <hr className="border-gray-300 max-w-md mx-auto"></hr>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {VALUES.map((v) => (
            <div key={v.title} className="text-center bg-white rounded-2xl p-8 shadow-sm">
              <v.icon className="w-10 h-10 text-green-600 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-800 mb-2">{v.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== 團隊介紹 ========== */}
      {/* <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[24px] text-gray-700">Our Team</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">我們的專業團隊</h3>
          <p className="text-sm text-gray-600 mb-3">
            我們的清潔人員均經過嚴格篩選及培訓，熟悉各類場所的清潔及消毒要求。
          </p>
          <hr className="border-gray-300"></hr>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TEAM.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <img
                src={t.img}
                alt={`寶保清潔團隊：${t.name}（${t.role}）`}
                className="w-full h-[220px] object-cover"
              />
              <div className="p-6 text-center">
                <h4 className="font-semibold text-gray-800 mb-1">{t.name}</h4>
                <p className="text-xs text-green-700 mb-3">{t.role}</p>
                <p className="text-xs text-gray-600 leading-relaxed">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section> */}

      {/* ========== 聯絡 CTA ========== */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center bg-gray-50 rounded-xl py-14 px-8">
          <h2 className="text-[28px] font-bold text-gray-900 mb-4">
            準備好讓空間煥然一新了嗎？
          </h2>
          <p className="text-gray-600 text-sm md:text-base mb-8 max-w-xl mx-auto">
            立即聯絡寶保清潔工程有限公司，取得免費報價。辦公室、診所、商鋪、學校及家居清潔服務，最快翌日可安排。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/apply"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-md text-sm hover:bg-green-700 transition"
            >
              立即索取報價
            </Link>
            <Link
              to="/service"
              className="inline-block border-2 border-green-600 text-green-700 px-8 py-3 rounded-md text-sm hover:bg-green-50 transition"
            >
              瀏覽服務項目
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
