import { useRef, useEffect } from 'react';
import './CurrentTask.css';

interface Props {
  currentTask: string;
}

function CurrentTask({ currentTask }: Props) {
  const prevTaskRef = useRef<string>('');

  useEffect(() => {
    prevTaskRef.current = currentTask;
  }, [currentTask]);

  return (
    <div className="current-task">
      <h3>Последние задачи:</h3>
      <p><strong>Текущая:</strong> {currentTask || 'Нет'}</p>
      <p><strong>Предыдущая:</strong> {prevTaskRef.current || 'Нет'}</p>
    </div>
  );
}

export default CurrentTask;

