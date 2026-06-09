import { useEffect, useRef, useState } from 'react'
import './App.css'

function reorder(list, fromId, toId) {
  const from = list.findIndex((t) => t.id === fromId)
  const to = list.findIndex((t) => t.id === toId)
  if (from === -1 || to === -1 || from === to) return list
  const result = [...list]
  const [removed] = result.splice(from, 1)
  result.splice(to, 0, removed)
  return result
}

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
  const [dragOverId, setDragOverId] = useState(null)
  const dragIdRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus()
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
    setTasks([...tasks, { id: Date.now(), text: newTask, done: false }])
    setNewTask('')
    if (inputRef.current) inputRef.current.focus()
  }

  const handleToggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const handleDragStart = (e, id) => {
    dragIdRef.current = id
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e, id) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (id !== dragOverId) setDragOverId(id)
  }

  const handleDrop = (e, targetId) => {
    e.preventDefault()
    if (dragIdRef.current !== null) {
      setTasks((prev) => reorder(prev, dragIdRef.current, targetId))
    }
    dragIdRef.current = null
    setDragOverId(null)
  }

  const handleDragEnd = () => {
    dragIdRef.current = null
    setDragOverId(null)
  }

  const completedCount = tasks.filter((t) => t.done).length
  const sortedTasks = [...tasks].sort((a, b) => Number(a.done) - Number(b.done))

  return (
    <div className="app">
      <div className="deco deco-top-right" aria-hidden="true">
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* hanging plant stem */}
          <line x1="80" y1="0" x2="80" y2="38" stroke="#c8b89a" strokeWidth="2" strokeLinecap="round"/>
          {/* pot */}
          <rect x="70" y="38" width="20" height="14" rx="4" fill="#e8c4a0"/>
          <rect x="68" y="36" width="24" height="5" rx="2.5" fill="#d4a882"/>
          {/* big leaf left */}
          <ellipse cx="58" cy="55" rx="18" ry="10" fill="#a8c89a" transform="rotate(-30 58 55)"/>
          <line x1="58" y1="48" x2="52" y2="64" stroke="#8aab7a" strokeWidth="1.2" strokeLinecap="round"/>
          {/* big leaf right */}
          <ellipse cx="98" cy="58" rx="18" ry="10" fill="#b8d4a8" transform="rotate(25 98 58)"/>
          <line x1="96" y1="50" x2="102" y2="66" stroke="#8aab7a" strokeWidth="1.2" strokeLinecap="round"/>
          {/* small leaf */}
          <ellipse cx="72" cy="70" rx="12" ry="7" fill="#c8ddb8" transform="rotate(10 72 70)"/>
          <line x1="72" y1="64" x2="70" y2="76" stroke="#8aab7a" strokeWidth="1" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="deco deco-bottom-left" aria-hidden="true">
        <svg width="120" height="100" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* stem */}
          <line x1="30" y1="100" x2="30" y2="55" stroke="#c8b89a" strokeWidth="2" strokeLinecap="round"/>
          <line x1="30" y1="75" x2="12" y2="58" stroke="#c8b89a" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="30" y1="65" x2="50" y2="50" stroke="#c8b89a" strokeWidth="1.5" strokeLinecap="round"/>
          {/* flower */}
          <circle cx="30" cy="48" r="8" fill="#f9c4a8"/>
          <ellipse cx="30" cy="34" rx="6" ry="9" fill="#f4a488"/>
          <ellipse cx="30" cy="62" rx="6" ry="9" fill="#f4a488"/>
          <ellipse cx="16" cy="48" rx="9" ry="6" fill="#f4a488"/>
          <ellipse cx="44" cy="48" rx="9" ry="6" fill="#f4a488"/>
          <ellipse cx="20" cy="37" rx="6" ry="9" fill="#f9c4a8" transform="rotate(-45 20 37)"/>
          <ellipse cx="40" cy="37" rx="6" ry="9" fill="#f9c4a8" transform="rotate(45 40 37)"/>
          <ellipse cx="20" cy="59" rx="6" ry="9" fill="#f9c4a8" transform="rotate(45 20 59)"/>
          <ellipse cx="40" cy="59" rx="6" ry="9" fill="#f9c4a8" transform="rotate(-45 40 59)"/>
          <circle cx="30" cy="48" r="6" fill="#e8714a"/>
          {/* left leaf */}
          <ellipse cx="8" cy="68" rx="14" ry="8" fill="#a8c89a" transform="rotate(-25 8 68)"/>
          <line x1="14" y1="62" x2="2" y2="74" stroke="#8aab7a" strokeWidth="1" strokeLinecap="round"/>
          {/* right leaf */}
          <ellipse cx="55" cy="72" rx="14" ry="8" fill="#b8d4a8" transform="rotate(20 55 72)"/>
        </svg>
      </div>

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
          <li
            key={task.id}
            className={`task-item${dragOverId === task.id && dragIdRef.current !== task.id ? ' drag-over' : ''}`}
            draggable={!task.done}
            onDragStart={!task.done ? (e) => handleDragStart(e, task.id) : undefined}
            onDragOver={!task.done ? (e) => handleDragOver(e, task.id) : undefined}
            onDrop={!task.done ? (e) => handleDrop(e, task.id) : undefined}
            onDragEnd={handleDragEnd}
          >
            {!task.done && <span className="drag-handle">⠿</span>}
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
