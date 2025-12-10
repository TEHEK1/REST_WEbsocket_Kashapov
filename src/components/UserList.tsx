import { useState } from 'react';
import { useGetUsersQuery } from '../store/api/usersApi';
import type { User } from '../store/api/usersApi';
import './UserList.css';

interface UserListProps {
  onEditUser: (user: User) => void;
}

const UserList = ({ onEditUser }: UserListProps) => {
  const { data: users, isLoading, isError, error, refetch } = useGetUsersQuery();
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  if (isLoading) {
    return <div className="loading">Загрузка пользователей...</div>;
  }

  if (isError) {
    return (
      <div className="error">
        <p>Ошибка загрузки: {error?.toString()}</p>
        <button onClick={() => refetch()}>Повторить</button>
      </div>
    );
  }

  return (
    <div className="user-list">
      <h2>Список пользователей</h2>
      <button className="refresh-btn" onClick={() => refetch()}>
        Обновить список
      </button>
      
      <div className="users-container">
        {users?.map((user) => (
          <div
            key={user.id}
            className={`user-card ${selectedUserId === user.id ? 'selected' : ''}`}
            onClick={() => setSelectedUserId(user.id)}
          >
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </div>
            <button
              className="edit-btn"
              onClick={(e) => {
                e.stopPropagation();
                onEditUser(user);
              }}
            >
              Редактировать
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;