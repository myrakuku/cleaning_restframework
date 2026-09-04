import { useEffect } from 'react'
import { Link } from 'react-router-dom'

// 生成的真實照片（無人臉）
import heroImg from '../assets/jobcase/heroimg.jpg'

const FAQS = [
  {
    q: '你們提供哪些地區的清潔服務？',
    a: '我們服務香港全港各區，包括港島、九龍及新界。常見服務地區包括中西區、灣仔、東區、油尖旺、深水埗、九龍城、觀塘、荃灣、葵青、屯門、元朗、沙田、大埔等。如屬偏遠地區或離島，歡迎在報價時查詢，我們會盡量安排。',
  },
  {
    q: '收費如何計算？會否有隱藏收費？',
    a: '收費會按服務類型、面積（尺數）、清潔範圍及頻率計算，同時提供靈活的按月收費方案，適合長期定期合作。你可以填寫網上報價表格，我們會盡快聯絡你並提供清晰報價，價格公道透明，沒有任何隱藏收費。確認報價後，最快翌日即可安排服務。',
  },
  // {
  //   q: '你們使用甚麼清潔劑？會否對小朋友或寵物有害？',
  //   a: '我們主要採用環保清潔劑及符合安全標準的消毒劑，減少對環境和人體的影響。診所及醫療場所則會按感染控制指引使用醫療級消毒劑。如家中有小朋友、孕婦或寵物，或對個別化學物質敏感，歡迎於報價時提出，我們會選用合適的清潔用品。',
  // },
  {
    q: '可以預約即日或緊急清潔服務嗎？',
    a: '我們24小時全天候營業，提供彈性的緊急清潔服務，視乎當日人手及地區調配，部分情況可安排即日上門。一般預約建議提前1至3日預訂，確保能安排合適師傅，如需入伙清潔、售後清潔等緊急需求，可隨時聯繫我們優先處理。',
  },
  {
    q: '清潔服務一般包含哪些項目？',
    a: '基礎清潔包含全屋除塵、拖地、抹窗、傢具表面擦拭、廁所及廚房清潔、垃圾清理等項目。針對深層清潔會額外包含油漬重洗、縫隙除塵、牆身清潔、地磚拋光、消毒殺菌等，可依你的家居或商鋪需求客製調整。',
  },
  {
    q: '你們有提供定期上門清潔服務嗎？',
    a: '有的，我們支援每日、每星期的定期家居及商業清潔服務，主打靈活按月收費模式，適合長期合作。長期客戶可享有專屬優惠價，固定師傅上門熟悉環境，清潔品質更穩定，亦可彈性調整上門日期及時段。',
  },
  {
    q: '上門清潔需要顧客自行準備工具嗎？',
    a: '不需要，我們的清潔人員會自備全套專業清潔工具、器具及清潔劑，無需顧客額外準備。若現場有特殊設備、禁忌區域或不希望使用的清潔用品，可提前告知我們配合調整。',
  },
  {
    q: '家居清潔和深層清潔有甚麼分別？',
    a: '日常家居清潔主打基礎保養，處理表面灰塵、污漬及日常衛生問題，適合定期保潔；深層清潔針對長期累積的頑固油漬、水垢、塵蟎、縫隙污垢、牆地深層污跡，適合新屋入伙、租屋退租、長期未大掃除、裝修後清潔等場景。',
  },
  {
    q: '商鋪、寫字樓可以申請夜間清潔服務嗎？',
    a: '我們24小時全天候營業，專門提供商業場所非營業時段清潔服務，可完全配合客戶需求安排凌晨、深夜時段上門，徹底避免影響日常營運與辦公，適合各類店鋪、寫字樓、診所等場地。',
  },
];

export default function Faq() {
  useEffect(() => {
    document.title =
      '常見問題｜寶保清潔工程有限公司 BAOBAO CLEANING｜清潔服務收費及安排'
  }, [])

  return (
    <div className="font-sans text-gray-700">
      {/* ========== 頁面標題區 ========== */}
      <section className="relative h-[280px] md:h-[320px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="寶保清潔工程有限公司常見問題：清潔服務收費及安排"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-center">
          <h1 className="text-white text-[32px] md:text-[40px] font-bold leading-tight">
            常見問題
          </h1>
          <p className="text-white/90 text-base md:text-lg mt-3 max-w-2xl font-light leading-relaxed">
            關於清潔服務範圍、收費及清潔劑的常見疑問，
            <br className="hidden md:block" />
            我們為你一一解答。
          </p>
        </div>
      </section>

      {/* ========== FAQ 清單 ========== */}
      <section className="py-14 px-6 lg:px-12 max-w-4xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[24px] text-gray-700">FAQ</h2>
          <h3 className="text-[22px] font-semibold text-gray-800 mb-3">常見問題解答</h3>
          <p className="text-sm text-gray-600 mb-3">
            如果找不到你想要的答案，歡迎隨時透過 WhatsApp 或電郵聯絡我們查詢。
          </p>
          <hr className="border-gray-300"></hr>
        </div>

        <div className="space-y-6">
          {FAQS.map((faq, i) => (
            <div key={faq.q} className="bg-white rounded-2xl overflow-hidden shadow-sm">
              {/* 問題 */}
              <div className="p-6 pb-4">
                <div className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-600 text-white text-sm font-bold shrink-0 mt-0.5">
                    Q{i + 1}
                  </span>
                  <h4 className="font-semibold text-gray-800 text-lg leading-snug">{faq.q}</h4>
                </div>
              </div>
              {/* 答案 */}
              <div className="px-6 pb-6">
                <div className="flex items-start gap-3 pl-11">
                  <span className="text-green-600 font-bold mt-0.5">A</span>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== 其他問題 / CTA ========== */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        {/* <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <img
              src={faqImg1}
              alt="家居深層清潔服務"
              className="w-full h-[160px] object-cover"
            />
            <div className="p-6 text-center">
              <h4 className="font-semibold text-gray-800 mb-2">家居清潔查詢</h4>
              <p className="text-xs text-gray-600 mb-4">單次或定期家居清潔、裝修後大掃除，歡迎查詢報價。</p>
              <Link
                to="/service#home"
                className="inline-block bg-green-600 text-white px-6 py-2 rounded-md text-sm hover:bg-green-700 transition"
              >
                查看家居方案
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <img
              src={faqImg2}
              alt="浴室及廚房消毒服務"
              className="w-full h-[160px] object-cover"
            />
            <div className="p-6 text-center">
              <h4 className="font-semibold text-gray-800 mb-2">消毒服務查詢</h4>
              <p className="text-xs text-gray-600 mb-4">醫療級消毒、深層清潔及感染控制，適合診所及學校。</p>
              <Link
                to="/service#westclinic"
                className="inline-block bg-green-600 text-white px-6 py-2 rounded-md text-sm hover:bg-green-700 transition"
              >
                查看診所方案
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <img
              src={faqImg3}
              alt="辦公室日常清潔服務"
              className="w-full h-[160px] object-cover"
            />
            <div className="p-6 text-center">
              <h4 className="font-semibold text-gray-800 mb-2">商業清潔查詢</h4>
              <p className="text-xs text-gray-600 mb-4">辦公室、商鋪、學校定期清潔，不影響日常運作。</p>
              <Link
                to="/apply"
                className="inline-block bg-green-600 text-white px-6 py-2 rounded-md text-sm hover:bg-green-700 transition"
              >
                索取報價
              </Link>
            </div>
          </div>
        </div> */}

        {/* 聯絡提示 */}
        <div className="mt-12 text-center bg-gray-50 rounded-xl py-10 px-8">
          <h4 className="font-semibold text-gray-800 mb-2">仍有其他問題？</h4>
          <p className="text-sm text-gray-600 mb-6">
            歡迎透過 WhatsApp 或表單聯絡我們，我們會盡快回覆你的查詢。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/apply"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-md text-sm hover:bg-green-700 transition"
            >
              聯絡我們
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
