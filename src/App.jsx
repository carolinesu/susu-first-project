import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const defaultTasks = [
    { id: 1, text: 'Finish PM roadmap draft', done: false },
    { id: 2, text: 'Review weekly metrics', done: true },
  ]

  const [tasks, setTasks] = useState(() => {
    try {
      const stored = window.localStorage.getItem('tasks')
      if (!stored) return defaultTasks

      const parsed = JSON.parse(stored)
      if (!Array.isArray(parsed)) return defaultTasks

      return parsed
    } catch {
      return defaultTasks
    }
  })
  const [newTask, setNewTask] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem('tasks', JSON.stringify(tasks))
    } catch {
      // ignore write errors
    }
  }, [tasks])

  const handleAddTask = () => {
    if (!newTask.trim()) return

    const task = {
      id: Date.now(),
      text: newTask,
      done: false,
    }

    setTasks([...tasks, task])
    setNewTask('')

    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const handleToggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    )
    setTasks(updatedTasks)
  }

  const handleDeleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id)
    setTasks(updatedTasks)
  }

  const completedCount = tasks.filter((task) => task.done).length
  const sortedTasks = [...tasks].sort(
    (a, b) => Number(a.done) - Number(b.done)
  )

  return (
    <div className="app">
      <h1>SuSu's Task Tracker</h1>
      <p>
        Completed {completedCount} of {tasks.length} tasks
      </p>

      <div className="input-row">
        <input
          ref={inputRef}
          type="text"
          placeholder="Add a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              handleAddTask()
            }
          }}
        />
        <button onClick={handleAddTask}>Add</button>
      </div>

      <ul className="task-list">
        {sortedTasks.map((task) => (
         <li key={task.id} className="task-item">
         <label>
           <input
             type="checkbox"
             checked={task.done}
             onChange={() => handleToggleTask(task.id)}
           />
           <span className={task.done ? 'done' : ''}>{task.text}</span>
         </label>
       
         <button
           className="delete-button"
           onClick={() => handleDeleteTask(task.id)}
           aria-label="Delete task"
         >
           ×
         </button>
       </li>
        ))}
      </ul>
    </div>
  )
}

export default App
