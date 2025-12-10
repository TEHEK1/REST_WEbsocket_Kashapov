import { useState } from 'react';
import './App.css';
import UserList from './components/UserList';
import UserFormRTK from './components/UserFormRTK';
import AxiosDemo from './components/AxiosDemo';
import type { User } from './store/api/usersApi';

function App() {
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleEditUser = (user: User) => {
    setEditingUser(user);
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
  };

  const handleSuccess = () => {
    setEditingUser(null);
  };

  return (
    <div className="app">
      <h1>Управление пользователями</h1>
      
      <div className="users-section">
        <div className="main-content">
          <UserFormRTK 
            editingUser={editingUser}
            onCancelEdit={handleCancelEdit}
            onSuccess={handleSuccess}
          />
          <UserList onEditUser={handleEditUser} />
        </div>
      </div>

      <AxiosDemo />
    </div>
  );
}

export default App;
