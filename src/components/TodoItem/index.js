// Write your code here
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodoItem} = props
  const {id, title} = todoDetails

  const onClickDelete = () => {
    deleteTodoItem(id)
  }

  return (
    <li className="todo-item">
      <p>{title}</p>
      <button type="button" className="button" onClick={onClickDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
