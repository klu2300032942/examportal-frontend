import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'
import './Exams.css'  // Import the CSS

function Exams() {
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.listExams().then((data) => {
      setExams(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="loading">Loading exams...</div>

  return (
    <div className="exams-container">
      <h2 className="exams-title">Available Exams</h2>
      <ul className="exams-list">
        {exams.map((e) => (
          <li key={e.id} className="exam-item">
            <div className="exam-info">
              <div className="exam-title">{e.title}</div>
              <div className="exam-duration">Duration: {e.durationMinutes} min</div>
            </div>
            <Link to={`/exams/${e.id}`} className="exam-start-btn">
              Start
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Exams
