import axios from 'axios';

export type Transaction = {
  id: number;
  description: string;
  amount: number;
};

const apiClient = axios.create({
  baseURL: 'https://api.example.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchTransactions = async (): Promise<Transaction[]> => {
  // Dados mockados para evitar dependência de uma API externa
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, description: 'Depósito inicial', amount: 20000 },
        { id: 2, description: 'Compra no mercado', amount: -150 },
        { id: 3, description: 'Transferência recebida', amount: 500 },
      ]);
    }, 1000); // Simula um atraso de 1 segundo
  });
};