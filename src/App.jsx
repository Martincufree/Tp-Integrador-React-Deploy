import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Home from './Pages/Home';
import Listado from './Pages/Listado';
// Si vas a usar estilos globales, importalos aquí
// import './App.css'; 

function App() {
  return (
    <Router>
      <Header />
      <main style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listado" element={<Listado />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;