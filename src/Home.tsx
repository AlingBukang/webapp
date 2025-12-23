import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Task = {
  id: string
  name: string
  createdAt: string
}

function Home() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [saving, setSaving] = useState(false)

  const loadTasks = async () => {
    setStatus('loading')
    setErrorMessage('')
    try {
      const response = await fetch('/api/tasks')
      if (!response.ok) {
        throw new Error('Unable to load tasks')
      }
      const data = (await response.json()) as { tasks: Task[] }
      setTasks(data.tasks)
      setStatus('ready')
    } catch (error) {
      setStatus('error')
      setErrorMessage('Failed to reach the API. Is the server running?')
    }
  }

  useEffect(() => {
    void loadTasks()
  }, [])

  const handleClick = () => {
    navigate('/about')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = newTask.trim()
    if (!trimmed) {
      return
    }
    setSaving(true)
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: trimmed }),
      })
      if (!response.ok) {
        throw new Error('Unable to create task')
      }
      const data = (await response.json()) as { task: Task }
      setTasks((current) => [data.task, ...current])
      setNewTask('')
    } catch (error) {
      setErrorMessage('Unable to create task. Please retry.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    setSaving(true)
    try {
      const response = await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error('Unable to delete task')
      }
      setTasks((current) => current.filter((task) => task.id !== id))
    } catch (error) {
      setErrorMessage('Unable to delete task. Please retry.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h1>Home Page</h1>
      <p>This page uses the backend API to manage tasks for Playwright tests.</p>

      <section aria-label="Task manager">
        <h2>Task Manager</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="task-input">New task</label>
          <div>
            <input
              id="task-input"
              value={newTask}
              onChange={(event) => setNewTask(event.target.value)}
              placeholder="Add a new task"
              data-testid="task-input"
            />
            <button type="submit" disabled={saving || !newTask.trim()}>
              {saving ? 'Saving...' : 'Add task'}
            </button>
          </div>
        </form>
        {status === 'loading' && <p>Loading tasks from the API...</p>}
        {status === 'error' && <p role="alert">{errorMessage}</p>}
        {status === 'ready' && tasks.length === 0 && <p>No tasks yet. Add one above.</p>}
        {errorMessage && status !== 'error' && <p role="alert">{errorMessage}</p>}
        <ul data-testid="task-list">
          {tasks.map((task) => (
            <li key={task.id}>
              <span>{task.name}</span>
              <button type="button" onClick={() => handleDelete(task.id)} disabled={saving}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </section>

      <button onClick={handleClick}>Go to About Page</button>
    </div>
  )
}

export default Home
