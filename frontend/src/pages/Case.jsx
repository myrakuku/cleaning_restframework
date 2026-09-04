import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'

// 生成的真實空間照片（無人臉）
import officeImg1 from '../assets/generated/result-office1.jpg'
import officeImg2 from '../assets/generated/result-office2.jpg'
import clinicImg from '../assets/generated/result-clinic.jpg'
import schoolImg from '../assets/generated/result-classroom.jpg'
import shopImg from '../assets/generated/result-shop.jpg'
import homeImg1 from '../assets/generated/result-living.jpg'
import homeImg2 from '../assets/generated/result-interior.jpg'
import bathroomImg from '../assets/generated/result-bathroom.jpg'
import hotelImg from '../assets/generated/result-hotel.jpg'
import heroImg from '../assets/generated/hero.jpg'
import actionImg from '../assets/generated/action-mop.jpg'

const CASES = [
  {
    img: officeImg1,
    tag: '辦公室',
    title: '中環寫字樓每週定期清潔',
    location: '中環',
    desc: '為約 3,000 平方呎的金融公司辦公室提供每週三次清潔服務，包括地毯吸塵、桌面消毒及茶水間深層清潔，不影響辦公運作。',
    result: '清潔完成後辦公室煥然一新，客戶滿意並續約長期服務。',
  },
  {
    img: officeImg2,
    tag: '辦公室',
    title: '共享工作空間深層清潔',
    location: '觀塘',
    desc: '為共享工作空間提供一次性深層清潔及消毒，涵蓋會議室、電話房、廚房及洗手間，採用環保清潔劑。',
    result: '深層清潔後環境衛生大幅提升，會員體驗明顯改善。',
  },
  {
    img: clinicImg,
    tag: '診所',
    title: '西醫診所醫療級消毒服務',
    location: '荃灣',
    desc: '為西醫診所提供每日診後清潔及醫療級消毒，符合感染控制指引，包括診症室、儀器表面及候診區。',
    result: '診所通過衛生檢查，病人及醫護人員均安心使用。',
  },
  {
    img: schoolImg,
    tag: '學校',
    title: '小學校園流感季節加強消毒',
    location: '沙田',
    desc: '於流感季節為小學提供課室、禮堂及洗手間的加強消毒清潔服務，重點處理高接觸表面。',
    result: '校園衛生水平提升，獲校方讚賞並續約至整個學年。',
  },
  {
    img: shopImg,
    tag: '商鋪',
    title: '零售店舖開舖前清潔服務',
    location: '旺角',
    desc: '為零售服裝店提供每日開舖前清潔，包括櫥窗抹拭、入口地氈清潔及地板拋光，令店面時刻亮麗。',
    result: '店舖形象提升，顧客進店體驗明顯改善。',
  },
  {
    img: homeImg1,
    tag: '家居',
    title: '住宅裝修後大掃除',
    location: '將軍澳',
    desc: '為新裝修住宅提供裝修後大掃除，清除灰塵及裝修殘留物，涵蓋全屋地板、廚房、浴室及窗戶。',
    result: '新居即時可以入住，客戶對清潔效果非常滿意。',
  },
  {
    img: homeImg2,
    tag: '家居',
    title: '定期家居深層清潔',
    location: '太古城',
    desc: '為家庭客戶提供每月一次的全屋深層清潔，包括廚房浴室消毒、傢俬除塵及地板清潔。',
    result: '長期客戶，家居時刻保持乾淨整齊。',
  },
  {
    img: bathroomImg,
    tag: '家居',
    title: '浴室及廚房專業消毒',
    location: '紅磡',
    desc: '針對浴室及廚房進行專業去漬及消毒，去除水垢、皂垢及油漬，採用安全環保清潔劑。',
    result: '浴室及廚房回復光潔，衛生水平大大提升。',
  },
  {
    img: hotelImg,
    tag: '商業',
    title: '服務式住宅客房清潔',
    location: '尖沙咀',
    desc: '為服務式住宅提供客房及公共空間的定期清潔，包括床舖整理、地面清潔及浴室消毒。',
    result: '客房保持高標準衛生，住客滿意度持續上升。',
  },
]

export default function Case() {
  useEffect(() => {
    document.title =
      '案例展示｜辦公室・診所・學校・商鋪・家居清潔實例｜寶保清潔工程有限公司'
  }, [])

  return (
    <div className="font-sans text-gray-700">
      {/* ========== 頁面標題區 ========== */}
      <section className="relative h-[280px] md:h-[320px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="寶保清潔工程有限公司案例展示：真實清潔服務成果"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-center">
          <h1 className="text-white text-[32px] md:text-[40px] font-bold leading-tight">
            案例展示
          </h1>
          <p className="text-white/90 text-base md:text-lg mt-3 max-w-2xl font-light leading-relaxed">
            看看我們為辦公室、診所、學校、商鋪及家居客戶完成的清潔及消毒實例，
            <br className="hidden md:block" />
            以專業標準作業，確保每個空間都乾淨衛生。
          </p>
        </div>
      </section>

      {/* ========== 案例網格 ========== */}
      <section className="py-14 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[24px] text-gray-700">Our Cases</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">真實清潔案例</h3>
          <p className="text-sm text-gray-600 mb-3">
            以下為我們過往服務的場所類型及清潔成果，涵蓋香港各區的辦公室、診所、學校、商鋪及住宅。
          </p>
          <hr className="border-gray-300"></hr>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASES.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <div className="relative">
                <img
                  src={c.img}
                  alt={`${c.title}（${c.tag}）清潔案例`}
                  className="w-full h-[200px] object-cover"
                />
                <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
                  {c.tag}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-green-600" />
                  {c.location}
                </div>
                <h4 className="font-semibold text-gray-800 mb-3">{c.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">{c.desc}</p>
                <p className="text-xs text-green-700 leading-relaxed">
                  <span className="font-semibold">成果：</span>
                  {c.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== 案例後 CTA ========== */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative h-[300px]">
            <img
              src={actionImg}
              alt="專業清潔人員拖地清潔地面"
              className="w-full h-full object-cover rounded-xl border-4 border-green-500"
            />
          </div>
          <div>
            <h2 className="text-[28px] font-bold text-gray-900 mb-4">
              想擁有同樣乾淨整潔的空間？
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              無論是辦公室、診所、商鋪、學校還是家居，我們都能為你提供專業的清潔及消毒服務。立即聯絡我們索取報價！
            </p>
            <Link
              to="/apply"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-7 py-3 rounded-md text-sm hover:bg-green-700 transition"
            >
              立即報價 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
