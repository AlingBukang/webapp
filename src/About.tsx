import { useNavigate } from 'react-router-dom'

function About() {
  const navigate = useNavigate()

  const handleBack = () => {
    navigate('/')
  }

  return (
    <div>
      <h1>About Page</h1>
      <p>This is the subpage.</p>
      <button onClick={handleBack}>Back to Home</button>
    </div>
  )
}

export default About
