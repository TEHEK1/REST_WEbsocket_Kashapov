import { useState, useEffect } from 'react';
import { useCreateUserMutation, useUpdateUserMutation } from '../store/api/usersApi';
import type { User } from '../store/api/usersApi';
import './UserFormRTK.css';

interface UserFormRTKProps {
  editingUser: User | null;
  onCancelEdit: () => void;
  onSuccess: () => void;
}

const UserFormRTK = ({ editingUser, onCancelEdit, onSuccess }: UserFormRTKProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

  const isLoading = isCreating || isUpdating;
  const isEditing = editingUser !== null;

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
    } else {
      setName('');
      setEmail('');
    }
    setSuccessMessage('');
  }, [editingUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      return;
    }

    try {
      if (isEditing && editingUser) {
        await updateUser({
          id: editingUser.id,
          name: name.trim(),
          email: email.trim(),
        }).unwrap();
        setSuccessMessage('Пользователь успешно обновлен!');
      } else {
        await createUser({
          name: name.trim(),
          email: email.trim(),
        }).unwrap();
        setSuccessMessage('Пользователь успешно создан!');
      }

      setName('');
      setEmail('');
      
      setTimeout(() => {
        setSuccessMessage('');
        onSuccess();
      }, 1500);
    } catch (error) {
      console.error('Error:', error);
      setSuccessMessage('Произошла ошибка при сохранении');
    }
  };

  const handleCancel = () => {
    setName('');
    setEmail('');
    setSuccessMessage('');
    onCancelEdit();
  };

  const isFormValid = name.trim().length > 0 && email.trim().length > 0;

  return (
    <div className="user-form-rtk">
      <h2>{isEditing ? 'Редактирование пользователя' : 'Добавление пользователя'}</h2>
      
      {successMessage && (
        <div className={`message ${successMessage.includes('ошибка') ? 'error' : 'success'}`}>
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="rtk-name">Имя:</label>
          <input
            type="text"
            id="rtk-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Введите имя"
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="rtk-email">Email:</label>
          <input
            type="email"
            id="rtk-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Введите email"
            disabled={isLoading}
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="submit-btn"
            disabled={!isFormValid || isLoading}
          >
            {isLoading ? 'Сохранение...' : isEditing ? 'Сохранить' : 'Создать'}
          </button>
          
          {isEditing && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
              disabled={isLoading}
            >
              Отмена
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default UserFormRTK;