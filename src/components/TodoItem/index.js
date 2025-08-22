import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodoItem, updateTodoItem, toggleTodo} = props
  const {id, title, completed = false} = todoDetails

  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)

  const onClickDelete = () => deleteTodoItem(id)
  const onClickEdit = () => setIsEditing(true)
  const onClickSave = () => {
    updateTodoItem(id, editedTitle)
    setIsEditing(false)
  }

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={completed}
        onChange={() => toggleTodo(id)}
      />

      {isEditing ? (
        <>
          <input
            value={editedTitle}
            onChange={e => setEditedTitle(e.target.value)}
          />
          <button type="button" className="button" onClick={onClickSave}>
            Save
          </button>
        </>
      ) : (
        <>
          <p
            className="todo-text"
            style={{textDecoration: completed ? 'line-through' : 'none'}}
          >
            {title}
          </p>
          <button type="button" className="button" onClick={onClickEdit}>
            Edit
          </button>
          <button type="button" className="button" onClick={onClickDelete}>
            Delete
          </button>
        </>
      )}
    </li>
  )
}

export default TodoItem
