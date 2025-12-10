import './TodoItem.css';

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

interface Props {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function TodoItem({ task, onToggle, onDelete }: Props) {
  return (
    <div className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span className="task-text">{task.text}</span>
      <button 
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Удалить
      </button>
    </div>
  );
}

export default TodoItem;

