import { useState, useEffect } from 'react';

interface FormValues {
  name: string;
  email: string;
  password: string;
}

interface ValidationResult {
  name: boolean;
  email: boolean;
  password: boolean;
}

interface ValidationErrors {
  name: string;
  email: string;
  password: string;
}

export const useFormValidation = (values: FormValues) => {
  const [validationResult, setValidationResult] = useState<ValidationResult>({
    name: false,
    email: false,
    password: false,
  });

  const [errors, setErrors] = useState<ValidationErrors>({
    name: '',
    email: '',
    password: '',
  });

  useEffect(() => {
    const isNameValid = values.name.length >= 3;
    const nameError = !isNameValid && values.name.length > 0
      ? 'Имя должно содержать хотя бы 3 символа'
      : '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = emailRegex.test(values.email);
    const emailError = !isEmailValid && values.email.length > 0
      ? 'Введите правильный email'
      : '';

    const isPasswordValid = values.password.length >= 6;
    const passwordError = !isPasswordValid && values.password.length > 0
      ? 'Пароль должен содержать не менее 6 символов'
      : '';

    setValidationResult({
      name: isNameValid,
      email: isEmailValid,
      password: isPasswordValid,
    });

    setErrors({
      name: nameError,
      email: emailError,
      password: passwordError,
    });
  }, [values.name, values.email, values.password]);

  return { validationResult, errors };
};

