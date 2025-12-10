import { Component } from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

interface Props {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

class TodoList extends Component<Props> {
  render() {
    const { tasks, onToggle, onDelete } = this.props;

    if (tasks.length === 0) {
      return <p style={{ color: '#888'}}>Нет задач</p>;
    }

    return (
      <div className="todo-list">
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>
    );
  }
}

export default TodoList;

