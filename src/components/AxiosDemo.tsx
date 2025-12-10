import { useState, useRef } from 'react';
import axios from 'axios';
import axiosInstance from '../api/axiosInstance';
import type { User } from '../store/api/usersApi';
import './AxiosDemo.css';

const AxiosDemo = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCancelled, setIsCancelled] = useState(false);
  
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchUsers = async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    
    setIsLoading(true);
    setError(null);
    setIsCancelled(false);
    setUsers([]);

    try {
      const response = await axiosInstance.get<User[]>('users', {
        signal: abortControllerRef.current.signal,
      });
      
      setUsers(response.data);
      setIsLoading(false);
    } catch (err) {
      if (axios.isCancel(err) || (err as Error).name === 'CanceledError') {
        setIsCancelled(true);
        setError('Запрос был отменен пользователем');
      } else {
        setError('Ошибка при загрузке данных');
      }
      setIsLoading(false);
    }
  };

  const cancelRequest = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  };

  return (
    <div className="axios-demo">
      <h2>Демонстрация Axios с AbortController</h2>

      <div className="demo-actions">
        <button 
          className="fetch-btn"
          onClick={fetchUsers}
          disabled={isLoading}
        >
          {isLoading ? 'Загрузка...' : 'Загрузить пользователей (Axios)'}
        </button>
        
        <button 
          className="cancel-btn"
          onClick={cancelRequest}
          disabled={!isLoading}
        >
          Отменить загрузку
        </button>
      </div>

      {error && (
        <div className={`status-message ${isCancelled ? 'cancelled' : 'error'}`}>
          {error}
        </div>
      )}

      {users.length > 0 && (
        <div className="axios-users-list">
          <h3>Загруженные пользователи:</h3>
          {users.map((user) => (
            <div key={user.id} className="axios-user-item">
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AxiosDemo;