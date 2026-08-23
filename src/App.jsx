import { useEffect, useState } from 'react'
import './App.css'

import { Task } from './components/Task/Task'
import { TaskForm } from './components/TaskForm/TaskForm'
import EmojiPicker from 'emoji-picker-react';

function App() {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    if (tasks.length === 0) return
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    try {
      const storedTasks = JSON.parse(localStorage.getItem('tasks'))
      setTasks(Array.isArray(storedTasks) ? storedTasks : [])
    } catch {
      setTasks([])
    }
  }, [])

  const AddTask = (name) => {
    setTasks(prev => {
      const safeTasks = Array.isArray(prev) ? prev : []
      return [...safeTasks, { name, done: false }]
    })
  }

  const updateTaskstatus = (taskIndex, newDone) => {
    setTasks(prev => {
      const safeTasks = Array.isArray(prev) ? prev : []
      const newTasks = [...safeTasks]
      if (newTasks[taskIndex]) {
        newTasks[taskIndex].done = newDone
      }
      return newTasks
    })
  }

  const removeTask = (indexForRemove) => {
    setTasks(prev => {
      const safeTasks = Array.isArray(prev) ? prev : []
      return safeTasks.filter((taskIndex, index) => index !== indexForRemove)
    })
  }

  const renameTask = (index, newName) => {
    setTasks(prev => {
      const safeTasks = Array.isArray(prev) ? prev : []
      const newTasks = [...safeTasks]
      if (newTasks[index]) {
        newTasks[index].name = newName
      }
      return newTasks
    })
  }

  const complete = Array.isArray(tasks) ? tasks.filter(t => t.done).length : 0
  const total = Array.isArray(tasks) ? tasks.length : 0
  const th = (1 / 3) * total
  const se = (2 / 3) * total

  const getMessage = () => {
    if (complete === 0) return '1000 Step starts with step 💪'
    if (complete <= th) return 'Keep going 👌'
    if (complete > th && complete <= se) return 'You are doing great 💓'
    if (complete > se && complete < total) return 'Too close 🤏 '
    if (complete === total) return 'Well done 💯'
  }

  return (
    <>
    <h2>{complete} / {total} Complete </h2>
    <h3>{getMessage()  }</h3>
      <div className='cont'>
      <TaskForm onAdd={AddTask}
                />
      {Array.isArray(tasks) && tasks.map((task, index) => (
        <Task
          key={`${task.name}-${index}`}
          {...task}
          ontoggle={done => updateTaskstatus(index, done)}
          onRemove={() => removeTask(index)}
          onRename={newName => renameTask(index, newName)}
        />
      ))}
      </div>
    </>
  )
}

export default App
