import {useState} from 'react'
import {v4 as uuid} from 'uuid'
import TodoItem from '../TodoItem'

import './index.css'

const initialTodosList = [
  {id: uuid(), title: 'Book the ticket for today evening'},
  {id: uuid(), title: 'Rent the movie for tomorrow movie night'},
  {id: uuid(), title: 'Confirm the slot for the yoga session tomorrow morning'},
  {id: uuid(), title: 'Drop the parcel at Bloomingdale'},
  {id: uuid(), title: 'Order fruits on Big Basket'},
  {id: uuid(), title: 'Fix the production issue'},
  {id: uuid(), title: 'Confirm my slot for Saturday Night'},
  {id: uuid(), title: 'Get essentials for Sunday car wash'},
]

const SimpleTodos = () => {
  const [todosList, setTodosList] = useState(initialTodosList)
  const [newTodo, setNewTodo] = useState('')

  const deleteTodoItem = id => {
    setTodosList(prev => prev.filter(each => each.id !== id))
  }

  const toggleTodo = id => {
    setTodosList(prev =>
      prev.map(todo =>
        todo.id === id ? {...todo, completed: !todo.completed} : todo,
      ),
    )
  }

  const addTodo = () => {
    const trimmed = newTodo.trim()
    if (trimmed === '') return

    const parts = trimmed.split(' ')
    const lastPart = parts[parts.length - 1]
    const repeatCount = parseInt(lastPart)

    let title = trimmed
    let count = 1

    if (!Number.isNaN(repeatCount)) {
      count = repeatCount
      title = parts.slice(0, -1).join(' ')
    }
    const arr = []
    for (let i = 0; i < count; i += 1) {
      const newTodoItem = {
        id: uuid(),
        title,
      }
      arr.push(newTodoItem)
    }
    setTodosList(prev => [...prev, ...arr])
    setNewTodo('')
  }

  const updateTodoItem = (id, newTitle) => {
    setTodosList(prev =>
      prev.map(todo => (todo.id === id ? {...todo, title: newTitle} : todo)),
    )
  }
  return (
    <div className="bg-container">
      <div className="card-container">
        <h1>Simple Todos</h1>
        <div className="add-todo-container">
          <input
            className="add-todo-input"
            value={newTodo}
            onChange={e => setNewTodo(e.target.value)}
            placeholder="Enter a todo"
          />
          <button className="add-todo-button" onClick={addTodo} type="button">
            Add
          </button>
        </div>
        <ul className="todos-container">
          {todosList.map(todo => (
            <TodoItem
              key={todo.id}
              todoDetails={todo}
              deleteTodoItem={deleteTodoItem}
              updateTodoItem={updateTodoItem}
              toggleTodo={toggleTodo}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SimpleTodos
