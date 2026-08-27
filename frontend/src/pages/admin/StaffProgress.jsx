import { useEffect, useState } from 'react'
import axios from '../../axios'

export default function StaffProgress() {
  const [rows, setRows] = useState([])

  useEffect(() => {
    axios.get('/api/staff-progress/').then((res) => setRows(res.data))
  }, [])

  return (
    <div>
      <h1>員工跟進進度表</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>Staff</th><th>總申請</th><th>待聯繫</th><th>跟進中</th>
              <th>已完成</th><th>未採納</th><th>已找數</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.username}>
              <td>{r.username}</td><td>{r.total}</td><td>{r.pending_contact}</td>
              <td>{r.contacted}</td><td>{r.completed}</td>
              <td>{r.not_accepted}</td><td>{r.paid}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
