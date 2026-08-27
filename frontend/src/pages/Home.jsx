import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '3rem' }}>
      <h1>🧹 清潔服務</h1>
      <p>專業清潔，立即申請報價</p>
      <Link to="/apply"><button style={{ padding: '10px 24px' }}>立即申請</button></Link>
      <p style={{ marginTop: 32 }}><Link to="/login">Staff / Admin 登入 →</Link></p>
    </div>
  )
}
