import { useAuthStore } from '../../stores/authStore';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Transaction } from '../../stores/authStore';

const Dashboard: React.FC = () => {
  const { balance, transactions } = useAuthStore();
  const navigate = useNavigate();
  const [transactionList, setTransactionList] = useState(transactions);

  useEffect(() => {
    const unsubscribe = useAuthStore.subscribe((state) => {
      setTransactionList(state.transactions);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-black min-h-screen text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold text-[#24E478] mb-6">Bem-vindo,</h1>

      <div className="bg-white text-black w-full max-w-2xl p-6 rounded-lg border-4 border-[#24E478] mb-6">
        <h2 className="text-xl font-semibold text-[#24E478]">Saldo Atual</h2>
        <p className="text-3xl font-bold text-[#24E478]">R$ {balance.toFixed(2)}</p>
      </div>

      <div className="bg-white text-black w-full max-w-2xl p-6 rounded-lg border-4 border-[#24E478] mb-6">
        <h2 className="text-xl font-semibold text-[#24E478] mb-4">Últimas Transações</h2>
        <ul className="space-y-2">
          {transactionList.map((transaction: Transaction, index: number) => (
            <li
              key={index}
              className="flex justify-between border-b pb-2 last:border-b-0"
            >
              <span>{transaction.description}</span>
              <span
                className={
                  transaction.amount >= 0
                    ? 'text-[#24E478] font-semibold'
                    : 'text-red-500 font-semibold'
                }
              >
                {transaction.amount >= 0 ? `+R$ ${transaction.amount.toFixed(2)}` : `R$ ${transaction.amount.toFixed(2)}`}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => navigate('/transfer')}
        className="bg-[#24E478] text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-500"
      >
        Nova Transferência
      </button>
    </div>
  );
};

export default Dashboard;