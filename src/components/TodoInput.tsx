import { useRef, FormEvent } from 'react';
import './TodoInput.css';

interface Props {
  onAdd: (text: string) => void;
}

function TodoInput({ onAdd }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = inputRef.current?.value;
    
    if (text) {
      onAdd(text);
      if (inputRef.current) {
        inputRef.current.value = '';
        inputRef.current.focus();
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input
        ref={inputRef}
        type="text"
        placeholder="Введите задачу..."
        autoFocus
      />
      <button type="submit">Добавить</button>
    </form>
  );
}

export default TodoInput;

