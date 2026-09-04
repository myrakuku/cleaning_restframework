import { useEffect, useState } from 'react'
import { X, Play } from 'lucide-react'

/**
 * 影片彈出視窗元件（本機HTML5影片）
 * - 預設只顯示縮圖 + 播放按鈕，點擊後才載入播放本機影片
 * - 按 Esc 或點擊背景／關閉按鈕即可關閉
 */
export default function VideoModal({ video, onClose }) {
  const [playing, setPlaying] = useState(false)

  // 切換/關閉彈窗時重置狀態；綁定Esc關閉
  useEffect(() => {
    setPlaying(false)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [video, onClose])

  if (!video) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      {/* 彈出內容 */}
      <div
        className="relative w-full max-w-3xl bg-white rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 頂部：標題 + 關閉 */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <h4 className="font-semibold text-gray-800 text-sm md:text-base truncate pr-4">
            {video.title}
          </h4>
          <button
            onClick={onClose}
            aria-label="關閉影片"
            className="text-gray-400 hover:text-gray-700 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 影片區域：未播放顯示縮圖，點擊才載入video */}
        <div className="relative aspect-video bg-black">
          {playing ? (
            <video
              className="absolute inset-0 w-full h-full"
              src={video.src}
              controls
              autoPlay
            />
          ) : (
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 w-full h-full group"
              aria-label={`播放影片：${video.title}`}
            >
              {video.thumb && (
                <img
                  src={video.thumb}
                  alt={video.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
              )}
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-green-600/90 flex items-center justify-center group-hover:bg-green-600 transition-colors shadow-lg">
                  <Play className="w-7 h-7 md:w-8 md:h-8 text-white fill-white" />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
