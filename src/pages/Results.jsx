import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'
import './Results.css'

function Results() {
  const { user } = useAuth()
  const [attempts, setAttempts] = useState([])
  const location = useLocation()

  useEffect(() => {
    if (user) {
      api.listAttempts(user.id).then(setAttempts)
    }
  }, [user?.id, location.key])

  if (!user) return <div className="loading">Please login to view results.</div>

  return (
    <div className="results-container">
      <h2 className="results-title">Your Results</h2>
      {attempts.length === 0 && <div className="no-attempts">No attempts yet.</div>}
      <ul className="results-list">
        {attempts.map((a) => (
          <li key={a.id} className="results-item">
            <div className="exam-info">
              <div className="exam-title">{a.examId}</div>
              <div className="exam-date">{new Date(a.date).toLocaleString()}</div>
            </div>
            <div className="exam-score">
              {a.score}/{a.total} ({a.percentage}%)
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Results
