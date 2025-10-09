import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegisterDtoSchema, type RegisterDto } from '@connectverse/shared';
import { api } from '../lib/api';
import { useAuthStore } from '../store/authStore';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver: zodResolver(RegisterDtoSchema),
    defaultValues: {
      role: 'client',
    },
  });

  const onSubmit = async (data: RegisterDto) => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/register', data);
      const { user, token, refreshToken } = response.data.data;

      setAuth(user, token, refreshToken);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'הרשמה נכשלה');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-4">
      <div className="card max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-8">הרשמה</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              שם מלא
            </label>
            <input
              id="name"
              type="text"
              {...register('name')}
              className="input"
              placeholder="שם מלא"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              אימייל
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className="input"
              placeholder="your@email.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              סיסמה
            </label>
            <input
              id="password"
              type="password"
              {...register('password')}
              className="input"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">סוג משתמש</label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="client"
                  {...register('role')}
                  className="ml-2"
                  defaultChecked
                />
                <span>לקוח</span>
              </label>
              <label className="flex items-center">
                <input type="radio" value="lawyer" {...register('role')} className="ml-2" />
                <span>עורך דין</span>
              </label>
            </div>
            {errors.role && <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? 'נרשם...' : 'הירשם'}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          כבר יש לך חשבון?{' '}
          <Link to="/login" className="text-primary-600 hover:underline">
            התחבר
          </Link>
        </p>
      </div>
    </div>
  );
}

