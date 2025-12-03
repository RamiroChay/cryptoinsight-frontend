import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Binance from './pages/Binance'; // Asegúrate de haber corregido el nombre del archivo
import Wazirx from './pages/Wazirx';

function App() {
  return (
    <Router>
      <Layout>
        {/* Barra de Navegación Interna */}
        <nav className="flex justify-center space-x-8 mb-8">
            <Link to="/" className="text-green-500 hover:text-white hover:underline uppercase tracking-widest">Dashboard</Link>
            <Link to="/binance" className="text-green-500 hover:text-white hover:underline uppercase tracking-widest">Binance</Link>
            <Link to="/wazirx" className="text-green-500 hover:text-white hover:underline uppercase tracking-widest">WazirX</Link>
        </nav>

        {/* Definición de Rutas */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/binance" element={<Binance />} />
          <Route path="/wazirx" element={<Wazirx />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;