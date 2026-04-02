import { Routes, Route } from 'react-router-dom';
import Login from './features/login/Login';
import Dashboard from './features/dashboard/Dashboard';
import Transfer from './features/transfer/Transfer';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/transfer" element={<Transfer />} />
    </Routes>
  );
}

export default App;
