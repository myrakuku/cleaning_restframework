import { Link } from 'react-router-dom'
import axios from '../../axios'
import ApplicationTable from '../../components/ApplicationTable'
import { FiCheckCircle, FiXCircle, FiInfo } from 'react-icons/fi'


export default function FollowingUp() {
  return (
    <ApplicationTable
      title="跟進中"
      params={{ status: 'contacted' }}
      actionSlot={(a, reload) => (
      <>
        <div className='flex space-x-4 items-center'>
          <button
            onClick={async () => {
              await axios.post(`/api/applications/${a.id}/complete/`)
              reload()
            }}
            className="text-emerald-600 hover:text-emerald-200"
          >
            <FiCheckCircle size={20} />
          </button>
          <button
            onClick={async () => {
              await axios.post(`/api/applications/${a.id}/not-accepted/`)
              reload()
            }}
            className="text-red-500 hover:text-red-200"
          >
            <FiXCircle size={20} />
          </button>
          <div>
            <Link to={`/admin/applications/${a.id}`} className="flex items-center gap-1 text-black hover:text-gray-400">
              <FiInfo size={18} />More
            </Link>
          </div>
        </div>
      </>

      )}
    />
  )
}
