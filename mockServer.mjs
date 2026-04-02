import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const transactions = [
  { id: 1, description: 'Depósito inicial', amount: 20000 },
  { id: 2, description: 'Compra no mercado', amount: -150 },
  { id: 3, description: 'Transferência recebida', amount: 500 },
];

app.get('/transactions', (req, res) => {
  res.json(transactions);
});

app.listen(PORT, () => {
  console.log(`Mock server running on http://localhost:${PORT}`);
});