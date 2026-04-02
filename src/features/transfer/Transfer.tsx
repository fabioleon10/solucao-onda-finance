import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '../../stores/authStore';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

const transferSchema = z.object({
  description: z.string().min(1, 'A descrição é obrigatória'),
  amount: z.number().positive('O valor deve ser positivo').min(1, 'O valor mínimo é R$1'),
});

type TransferForm = z.infer<typeof transferSchema>;

const Transfer: React.FC = () => {
  const { addTransaction } = useAuthStore();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TransferForm>({
    resolver: zodResolver(transferSchema),
  });

  const onSubmit = (data: TransferForm) => {
    addTransaction(data.description, -data.amount);
    alert('Transferência realizada com sucesso!');
    navigate('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg shadow-md w-96 space-y-6 border-4 border-[#24E478]"
      >
        <h1 className="text-3xl font-bold text-center text-[#24E478]">Nova Transferência</h1>
        <div>
          <label className="block text-sm font-medium text-[#24E478]">Descrição</label>
          <input
            {...register('description')}
            className="w-full p-3 border rounded mt-1 focus:outline-none focus:ring-2 focus:ring-[#24E478]"
            placeholder="Descrição da transferência"
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-[#24E478]">Valor (R$)</label>
          <input
            type="number"
            {...register('amount', { valueAsNumber: true })}
            className="w-full p-3 border rounded mt-1 focus:outline-none focus:ring-2 focus:ring-[#24E478]"
            placeholder="Valor da transferência"
          />
          {errors.amount && (
            <p className="text-red-500 text-sm">{errors.amount.message}</p>
          )}
        </div>
        <Button type="submit" variant="default" size="lg">
          Confirmar Transferência
        </Button>
      </form>
    </div>
  );
};

export default Transfer;