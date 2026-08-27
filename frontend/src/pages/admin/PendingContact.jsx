import { Link } from 'react-router-dom'
import axios from '../../axios'
import ApplicationTable from '../../components/ApplicationTable'
import { FiPhone, FiInfo } from 'react-icons/fi'


export default function PendingContact() {
  return (
    <ApplicationTable
      title="🆕 新申請（待聯繫）"
      params={{ status: 'pending_contact' }}
      actionSlot={(a, reload) => (
        <>
          <div className='flex space-x-4 items-center'>
          <button
            onClick={async () => {
              await axios.post(`/api/applications/${a.id}/contact/`)
              reload()
            }}
            className="flex items-center gap-1 text-sm text-teal-600 hover:text-teal-200 "
          >
            <FiPhone size={18} />
            已聯繫
          </button>
          <Link
            to={`/admin/applications/${a.id}`}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-200 "
          >
            <FiInfo size={18} />More
          </Link>
          </div>
        </>

      )}
    />
  )
}
