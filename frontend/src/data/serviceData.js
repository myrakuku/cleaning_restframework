// ============================================================
// 六大清潔方案資料（服務項目列表頁 + 各方案詳細頁共用）
// 圖片：目前使用 src/assets/homepage 及 src/assets/generated 內的照片
// 影片：目前使用 YouTube 佔位影片（真實清潔/消毒相關），
//       之後請替換 youtubeId 為你自己的影片 ID 即可
// ============================================================

// 服務對象主圖（homepage）
import officeImg from '../assets/homepage/office.jpeg'
import wclinicImg from '../assets/homepage/Wclinic.jpg'
import cclinicImg from '../assets/homepage/Cclinic.jpeg'
import shopImg from '../assets/homepage/clean.jpeg'
import schoolImg from '../assets/homepage/school.jpeg'
import houseImg from '../assets/homepage/hourse.jpeg'

// 生成的真實清潔照片（generated）
import actionMop from '../assets/generated/action-mop.jpg'
import actionKitchen from '../assets/generated/action-kitchen.jpg'
import equipSupplies from '../assets/generated/equipment-supplies.jpg'
import equipVacuum from '../assets/generated/equipment-vacuum.jpg'
import equipTools from '../assets/generated/equipment-tools.jpg'
import resultLiving from '../assets/generated/result-living.jpg'
import resultInterior from '../assets/generated/result-interior.jpg'
import resultBathroom from '../assets/generated/result-bathroom.jpg'
import resultBathroom2 from '../assets/generated/result-bathroom2.jpg'
import resultOffice1 from '../assets/generated/result-office1.jpg'
import resultOffice2 from '../assets/generated/result-office2.jpg'
import resultClassroom from '../assets/generated/result-classroom.jpg'
import resultShop from '../assets/generated/result-shop.jpg'
import resultClinic from '../assets/generated/result-clinic.jpg'
import resultHotel from '../assets/generated/result-hotel.jpg'

// 中醫
import Cclinic_cleaningservice_1 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_1.jpg';
import Cclinic_cleaningservice_2 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_2.jpg';
import Cclinic_cleaningservice_3 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_3.jpeg';
import Cclinic_cleaningservice_4 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_4.jpeg';
import Cclinic_cleaningservice_5 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_5.jpeg';
import Cclinic_cleaningservice_6 from '../assets/jobcase/Cclinic/Cclinic_cleaningservice_6.jpeg';

// office
import officeThumb1 from '../assets/jobcase/office/office_1_treatment.jpeg';
import officeThumb2 from '../assets/jobcase/office/office_2_treatment.jpeg';

import office_video_1_finished from '../assets/jobcase/office/office_video_1_finished.mov';
import office_video_2_cleaningservice from '../assets/jobcase/office/office_video_2_cleaningservice.mov';
import office_video_2_finished from '../assets/jobcase/office/office_video_2_finished.mov';
import office_video_3_formaldehyde_treatment from '../assets/jobcase/office/office_video_3_formaldehyde treatment.mov';
import office_video_4_finished from '../assets/jobcase/office/office_video_4_finished.mov';
import office_video_5_finished from '../assets/jobcase/office/office_video_5_finished.mov';
import office_video_6_finished from '../assets/jobcase/office/office_video_6_finished.mov';

export const SERVICE_PLANS = [
  {
    id: 'office',
    title: '辦公室清潔方案',
    en: 'Office Cleaning',
    img: officeImg,
    alt: '辦公室清潔方案：寫字樓日常清潔、地毯吸塵及消毒服務',
    desc: '為寫字樓、辦公室及共享工作空間提供日常與深層清潔，保持工作環境整潔衛生，提升員工效率及公司形象。',
    intro:
      '辦公室是公司形象的第一道門面，一個乾淨整潔的工作環境不但能提升員工士氣與生產力，更能給予客戶良好印象。我們的辦公室清潔方案涵蓋日常清潔、垃圾處理、地毯吸塵、茶水間及洗手間消毒，並可按需要在非辦公時間提供服務，完全不會影響日常工作運作。',
    features: ['清潔不影響辦公運作', '採用優質清潔劑', '可安排非辦公時間清潔', '定期深層清潔'],
    items: ['每日辦公室清潔', '垃圾處理', '地毯吸塵', '茶水間清潔消毒', '會議室及桌面消毒', '地板清潔打蠟'],
    images: [
      { src: officeThumb1, alt: '辦公室除甲醛處理現場' },
      { src: officeThumb2, alt: '辦公室清潔處理作業實況' },
    ],
    videos: [
      {
        src: office_video_1_finished,
        thumb: officeImg,
        title: '辦公室清潔完成效果展示'
      },
      {
        src: office_video_2_cleaningservice,
        thumb: officeImg,
        title: '辦公室現場清潔作業示範'
      },
      {
        src: office_video_2_finished,
        thumb: officeImg,
        title: '辦公室區域清潔完成效果'
      },
      {
        src: office_video_3_formaldehyde_treatment,
        thumb: officeImg,
        title: '辦公室除甲醛處理作業'
      },
      {
        src: office_video_4_finished,
        thumb: officeImg,
        title: '寫字樓清潔完畢環境實況'
      },
      {
        src: office_video_5_finished,
        thumb: officeImg,
        title: '辦公空間深層清潔成果'
      },
      {
        src: office_video_6_finished,
        thumb: officeImg,
        title: '整體辦公室清潔完工展示'
      }
    ],
  },
  {
    id: 'westclinic',
    title: '西醫診所清潔方案',
    en: 'Western Medical Clinic Cleaning',
    img: wclinicImg,
    alt: '西醫診所清潔方案：醫療級消毒、候診區清潔及感染控制',
    desc: '針對西醫診所的衛生要求，提供符合感染控制指引的專業清潔及醫療級消毒服務，保障病人及醫護人員安全。',
    intro:
      '診所的衛生水平直接影響病人健康與信心。我們熟悉醫療場所的感染控制要求，採用醫療級消毒劑，涵蓋診症室、治療室、儀器表面、候診區及洗手間，並妥善處理醫療廢物，為病人及醫護人員提供安全衛生的診療環境。',
    features: ['符合感染控制指引', '醫療級消毒劑', '儀器表面消毒', '醫療廢物處理'],
    items: ['診症室及治療室清潔', '儀器表面消毒', '候診椅及候診區清潔', '洗手間衛生管理', '醫療級消毒', '醫療廢物處理'],
    images: [
      // { src: resultClinic, alt: '西醫診所清潔及消毒後的診症室' },
      // { src: resultBathroom, alt: '診所洗手間衛生管理及消毒' },
      // { src: equipSupplies, alt: '醫療級消毒清潔用品' },
      // { src: actionMop, alt: '診所地面清潔消毒' },
      // { src: heroImg, alt: '診所醫療級消毒服務' },
    ],
    videos: [
      // { title: '醫療場所專業清潔與消毒', youtubeId: 'w85yj_Ft9rY', thumb: resultClinic },
      // { title: '清潔與消毒程序示範', youtubeId: 'isAOyzGk8ak', thumb: equipSupplies },
      // { title: '感染控制清潔指引', youtubeId: 'rfkzHv40Pz0', thumb: resultBathroom },
    ],
  },
  {
    id: 'tcmclinic',
    title: '中醫診所清潔方案',
    en: 'Chinese Medicine Clinic Cleaning',
    img: cclinicImg,
    alt: '中醫診所清潔方案：診症室及治療區消毒、環境衛生管理',
    desc: '為中醫診所提供專業清潔及消毒服務，涵蓋診症室、治療區及藥材櫃，營造衛生舒適的診療環境。',
    intro:
      '中醫診所講求環境衛生與舒適，針灸及推拿治療區的消毒尤其重要。我們為中醫診所提供全面的清潔消毒服務，包括診症室、治療床、儀器表面、藥材櫃及配藥區，確保每個角落都符合衛生標準，讓病人安心接受治療。',
    features: ['符合感染控制指引', '治療床及器具消毒', '藥材櫃及配藥區清潔', '醫療廢物處理'],
    items: ['診症室及治療區清潔', '治療床及儀器表面消毒', '候診椅及候診區清潔', '藥材櫃及配藥區清潔', '醫療級消毒', '醫療廢物處理'],
    images: [
      // { src: resultClinic, alt: '診所診症室清潔消毒' },
      // { src: equipSupplies, alt: '專業消毒清潔用品' },
      // { src: actionMop, alt: '診所地面清潔' },
      // { src: resultBathroom, alt: '診所洗手間清潔消毒' },
      // { src: heroImg, alt: '診所環境衛生管理服務' },
      { src: Cclinic_cleaningservice_1, alt: '中醫診所診症室清潔消毒作業' },
      { src: Cclinic_cleaningservice_2, alt: '中醫診所治療區環境清潔' },
      { src: Cclinic_cleaningservice_3, alt: '診所治療床與器具消毒服務' },
      { src: Cclinic_cleaningservice_4, alt: '中醫診所候診區衛生清潔' },
      { src: Cclinic_cleaningservice_5, alt: '藥材櫃及配藥區清潔保養' },
      { src: Cclinic_cleaningservice_6, alt: '中醫診所整體環境消毒工程' },
    ],
    videos: [
      // { title: '清潔與消毒程序示範', youtubeId: 'isAOyzGk8ak', thumb: equipSupplies },
      // { title: '診所環境清潔指引', youtubeId: 'rfkzHv40Pz0', thumb: resultClinic },
      // { title: '專業消毒服務', youtubeId: 'RMlPNvGLX5k', thumb: actionMop },
    ],
  },
  {
    id: 'shop',
    title: '商鋪清潔方案',
    en: 'Retail Shop Cleaning',
    img: shopImg,
    alt: '商鋪清潔方案：店面前場清潔、櫥窗抹拭及地板拋光',
    desc: '為零售商店、餐廳及服務行業提供開舖前後清潔服務，令店面時刻保持整潔亮麗，吸引顧客。',
    intro:
      '店面是顧客對你品牌的第一印象。我們的商鋪清潔方案提供開舖前後清潔、櫥窗及玻璃抹拭、入口地氈清潔、洗手間衛生管理及地板拋光服務，讓你的店鋪時刻以最佳狀態示人，提升顧客的購物體驗與回頭率。',
    features: ['開舖前清潔', '入口地氈清潔', '洗手間衛生管理', '地板拋光'],
    items: ['店面前場清潔', '櫥窗及玻璃抹拭', '入口地氈清潔', '洗手間衛生管理', '地板清潔拋光', '收銀櫃檯消毒'],
    images: [
      // { src: resultShop, alt: '零售店鋪清潔後整潔明亮的店面' },
      // { src: resultHotel, alt: '服務場所環境清潔保養' },
      // { src: actionMop, alt: '店鋪地板清潔' },
      // { src: heroImg, alt: '商鋪開舖前清潔服務' },
      // { src: resultOffice1, alt: '商業場所整潔環境' },
    ],
    videos: [
      // { title: '專業深層清潔示範', youtubeId: '_sx3c4YE3lo', thumb: resultShop },
      // { title: '店鋪清潔服務', youtubeId: 'RMlPNvGLX5k', thumb: actionMop },
      // { title: '商業場所消毒', youtubeId: 'isAOyzGk8ak', thumb: heroImg },
    ],
  },
  {
    id: 'school',
    title: '學校清潔方案',
    en: 'School Cleaning',
    img: schoolImg,
    alt: '學校清潔方案：課室、禮堂及洗手間清潔消毒，流感季節加強防護',
    desc: '為幼稚園、中小學及補習社提供校園清潔及消毒服務，特別加強流感季節的防護清潔，保障師生健康。',
    intro:
      '學校是學生健康成長的地方，衛生管理不容忽視。我們為幼稚園、中小學及補習社提供全面的校園清潔消毒服務，包括課室、禮堂、操場、洗手間及高接觸表面，並於流感季節加強消毒，全力守護師生健康。',
    features: ['流感季節加強消毒', 'Covid-19 防護清潔', '課室白板清潔', '地面打蠟'],
    items: ['課室及禮堂清潔', '操場及活動空間清潔', '洗手間清潔消毒', '白板及課室設備清潔', '地面打蠟', '流感季節加強消毒'],
    images: [
      // { src: resultClassroom, alt: '學校課室清潔消毒後的整潔環境' },
      // { src: actionMop, alt: '學校地面清潔' },
      // { src: equipVacuum, alt: '課室地毯及地面吸塵' },
      // { src: resultBathroom, alt: '學校洗手間清潔消毒' },
      // { src: heroImg, alt: '校園清潔消毒服務' },
    ],
    videos: [
      // { title: '校園清潔與消毒指引', youtubeId: 'rfkzHv40Pz0', thumb: resultClassroom },
      // { title: '課室清潔示範', youtubeId: 'l1MIcvoWGMo', thumb: actionMop },
      // { title: '消毒程序示範', youtubeId: 'isAOyzGk8ak', thumb: equipVacuum },
    ],
  },
  {
    id: 'home',
    title: '一般家居清潔方案',
    en: 'Home Cleaning',
    img: houseImg,
    alt: '一般家居清潔方案：住宅深層清潔、廚房浴室消毒及裝修後清潔',
    desc: '為住宅客戶提供單次或定期的家居清潔服務，包括全屋深層清潔、廚房浴室消毒及裝修後大掃除。',
    intro:
      '家是休息與放鬆的地方，乾淨整潔的居住環境對身心健康尤為重要。我們的家居清潔方案提供單次或定期服務，包括全屋除塵、地板清潔、廚房浴室消毒、傢俬抹拭及裝修後大掃除，全部採用優質清潔劑，對家人及寵物安全。',
    features: ['全屋深層清潔', '廚房及浴室消毒', '優質清潔劑', '單次或定期服務'],
    items: ['全屋除塵及地板清潔', '廚房清潔消毒', '浴室清潔消毒', '傢俬及櫃面抹拭', '窗戶及玻璃清潔', '裝修後大掃除'],
    images: [
      // { src: resultLiving, alt: '家居深層清潔後明亮整潔的客廳' },
      // { src: resultInterior, alt: '家居室內環境清潔保養' },
      // { src: resultBathroom, alt: '浴室清潔消毒後光潔如新' },
      // { src: resultBathroom2, alt: '浴室專業清潔成果' },
      // { src: actionKitchen, alt: '廚房清潔消毒服務' },
      // { src: equipSupplies, alt: '優質清潔用品' },
    ],
    videos: [
      // { title: '家居深層清潔示範', youtubeId: '_sx3c4YE3lo', thumb: resultLiving },
      // { title: '家居與辦公室消毒服務', youtubeId: 'RMlPNvGLX5k', thumb: actionKitchen },
      // { title: '清潔與消毒程序', youtubeId: 'isAOyzGk8ak', thumb: resultBathroom },
    ],
  },
]

// 依 id 取得方案（供詳細頁使用）
export function getPlanById(id) {
  return SERVICE_PLANS.find((p) => p.id === id)
}
