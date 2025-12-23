import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type HealthStatus = {
  status: string
  uptime: number
  tasks: number
}

function About() {
  const navigate = useNavigate()
  const [health, setHealth] = useState<HealthStatus | null>(null)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const loadHealth = async () => {
      try {
        const response = await fetch('/api/health')
        if (!response.ok) {
          throw new Error('Unable to fetch health')
        }
        const data = (await response.json()) as HealthStatus
        setHealth(data)
      } catch (error) {
        setErrorMessage('Unable to reach the API health endpoint.')
      }
    }

    void loadHealth()
  }, [])

  const handleBack = () => {
    navigate('/')
  }

  return (
    <div>
      <h1>About Page</h1>
      <p>This page checks the backend health endpoint.</p>
      {health ? (
        <ul>
          <li>
            <strong>Status:</strong> {health.status}
          </li>
          <li>
            <strong>Tasks in memory:</strong> {health.tasks}
          </li>
          <li>
            <strong>Uptime:</strong> {Math.round(health.uptime)}s
          </li>
        </ul>
      ) : (
        <p>{errorMessage || 'Loading health data...'}</p>
      )}
      <button onClick={handleBack}>Back to Home</button>
    </div>
  )
}

export default About
