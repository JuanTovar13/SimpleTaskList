import { useState } from 'react'

import './App.css'

type Task = { id: number; text: string }

function App() {
  const [text, setText] = useState('')
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask = () => {
    console.log(text)
    const newTask: Task = { id: Date.now(), text: text}
    setTasks((prev) => [...prev, newTask])
    setText('')
  }

  const removeTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  

  return (
    <div className="app">
      <h1>Lista de Tareas</h1>

      <div className="input-row">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe una tarea..."
        />
        <button onClick={addTask}>
          Agregar
        </button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span className="task-text">{task.text}</span>
            <button className="delete-btn" onClick={() => removeTask(task.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
