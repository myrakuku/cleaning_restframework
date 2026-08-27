import { Link } from 'react-router-dom'
import axios from '../../axios'
import ApplicationTable from '../../components/ApplicationTable'
import { useAuth } from '../../context/AuthContext'
// import 補充，加到檔案最上方 react‑icons 集合
import { FiRotateCcw, FiInfo } from 'react-icons/fi'


export default function NotAccepted() {
  const { user } = useAuth()
  return (
    <ApplicationTable
      title="❌ 未採納（潛在客）"
      params={{ status: 'not_accepted' }}
      actionSlot={(a, reload) => (
        <>
        <div className='flex space-x-4 items-center'>
          {user?.is_superuser && (
            <button
              onClick={async () => {
                await axios.post(`/api/applications/${a.id}/reopen/`)
                reload()
              }}
              className="flex items-center gap-1 text-sm text-amber-600 hover:text-amber-200"
            >
              <FiRotateCcw size={18} />
              轉回跟進
            </button>
          )}
          <Link
            to={`/admin/applications/${a.id}`}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-200"
          >
            <FiInfo size={23} />
          </Link>
        </div>
        </>
      )}
    />
  )
}
