import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '../../stores/authStore';
import { useNavigate } from 'react-router-dom';

const loginSchema = z.object({
  username: z.string().min(1, 'Usuário é obrigatório'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
});

type LoginForm = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
  const { authenticate } = useAuthStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginForm) => {
    const isAuthenticated = authenticate(data.username, data.password);
    if (isAuthenticated) {
      alert('Login realizado com sucesso!');
      navigate('/dashboard'); // Redireciona para o dashboard
    } else {
      alert('Credenciais inválidas. Tente novamente.');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-black">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg shadow-md w-96 space-y-6 border-4 border-[#24E478]"
      >
        <h1 className="text-3xl font-bold text-center text-[#24E478]">Bem-vindo</h1>
        <div>
          <label className="block text-sm font-medium text-[#24E478]">Email</label>
          <input
            {...register('username')}
            className="w-full p-3 border rounded mt-1 focus:outline-none focus:ring-2 focus:ring-[#24E478]"
            placeholder="Digite seu email"
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-[#24E478]">Senha</label>
          <input
            type="password"
            {...register('password')}
            className="w-full p-3 border rounded mt-1 focus:outline-none focus:ring-2 focus:ring-[#24E478]"
            placeholder="Digite sua senha"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>
        <button
          type="submit"
          className="w-full bg-[#24E478] text-white py-3 rounded-lg font-semibold hover:bg-green-500"
        >
          Entrar
        </button>
      </form>
    </div>
  );
};

export default Login;