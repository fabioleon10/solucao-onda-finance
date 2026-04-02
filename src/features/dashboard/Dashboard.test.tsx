import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useAuthStore } from '../../stores/authStore';
import Dashboard from './Dashboard';

vi.mock('../../stores/authStore', () => ({
  useAuthStore: vi.fn(),
}));

describe('Dashboard', () => {
  it('deve renderizar o saldo e as transações corretamente', () => {
    useAuthStore.mockReturnValue({
      balance: 1000,
      transactions: [
        { id: 1, description: 'Depósito', amount: 1000 },
        { id: 2, description: 'Compra', amount: -200 },
      ],
    });

    render(<Dashboard />);

    expect(screen.getByText('Saldo: R$ 1000.00')).toBeInTheDocument();
    expect(screen.getByText('Depósito')).toBeInTheDocument();
    expect(screen.getByText('Compra')).toBeInTheDocument();
    expect(screen.getByText('+R$ 1000.00')).toBeInTheDocument();
    expect(screen.getByText('R$ -200.00')).toBeInTheDocument();
  });
});