import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await login(username, password)
      navigate('/admin/applications')
    } catch {
      setError('登入失敗，請檢查帳號密碼')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-12 max-w-[320px]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <h1 className="mb-6 text-center text-xl font-light text-gray-700">後台登入</h1>

      <div className="mb-4">
        <label className="block mb-2 text-center font-light text-gray-700">帳號密碼</label>
        <input
          placeholder="帳號"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="w-full rounded-3xl bg-gray-100 px-4 py-3 font-light outline-none focus:ring-2 focus:ring-[#88C520]"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2 text-center font-light text-gray-700">密碼</label>
        <input
          type="password"
          placeholder="密碼"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full rounded-3xl bg-gray-100 px-4 py-3 font-light outline-none focus:ring-2 focus:ring-[#88C520]"
        />
      </div>

      {error && <p className="mb-3 text-red-500 text-center text-sm font-light">{error}</p>}

      <button
        type="submit"
        className="w-full py-3 font-light text-white transition-opacity hover:opacity-90"
        style={{ backgroundColor: '#88C520' }}
      >
        登入
      </button>
    </form>

  )
}
