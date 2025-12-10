import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useFormValidation } from '../hooks/useFormValidation';
import './UserForm.css';

const UserForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const { validationResult, errors } = useFormValidation({
    name,
    email,
    password,
  });

  const memoizedErrors = useMemo(() => {
    return {
      name: errors.name,
      email: errors.email,
      password: errors.password,
    };
  }, [errors.name, errors.email, errors.password]);

  const handleNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setSuccessMessage('');
  }, []);

  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setSuccessMessage('');
  }, []);

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setSuccessMessage('');
  }, []);

  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const allFieldsValid = 
      validationResult.name && 
      validationResult.email && 
      validationResult.password;
    
    setIsFormValid(allFieldsValid);
  }, [validationResult.name, validationResult.email, validationResult.password]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();

    if (isFormValid) {
      setSuccessMessage('Форма успешно отправлена');
      setName('');
      setEmail('');
      setPassword('');
    } else {
      if (!validationResult.name && nameInputRef.current) {
        nameInputRef.current.focus();
      } else if (!validationResult.email && emailInputRef.current) {
        emailInputRef.current.focus();
      } else if (!validationResult.password && passwordInputRef.current) {
        passwordInputRef.current.focus();
      }
    }
  }, [isFormValid, validationResult]);

  return (
    <div className="form-container">
      
      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="name">Имя:</label>
          <input
            ref={nameInputRef}
            type="text"
            id="name"
            value={name}
            onChange={handleNameChange}
            className={name.length > 0 && memoizedErrors.name ? 'input-error' : ''}
            placeholder="Введите имя (минимум 3 символа)"
          />
          {name.length > 0 && memoizedErrors.name && (
            <span className="error-message">{memoizedErrors.name}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            ref={emailInputRef}
            type="email"
            id="email"
            value={email}
            onChange={handleEmailChange}
            className={email.length > 0 && memoizedErrors.email ? 'input-error' : ''}
            placeholder="Введите email"
          />
          {email.length > 0 && memoizedErrors.email && (
            <span className="error-message">{memoizedErrors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Пароль:</label>
          <input
            ref={passwordInputRef}
            type="password"
            id="password"
            value={password}
            onChange={handlePasswordChange}
            className={password.length > 0 && memoizedErrors.password ? 'input-error' : ''}
            placeholder="Введите пароль (минимум 6 символов)"
          />
          {password.length > 0 && memoizedErrors.password && (
            <span className="error-message">{memoizedErrors.password}</span>
          )}
        </div>

        <button 
          type="submit" 
          className="submit-button"
          disabled={!isFormValid}
        >
          Отправить
        </button>
      </form>
    </div>
  );
};

export default UserForm;

