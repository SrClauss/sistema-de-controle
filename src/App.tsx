import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import Home from './pages/Home'
import Dashboard from './pages/admin/Dashboard'
import NovoCorte from './pages/admin/NovoCorte'
import Funcionarias from './pages/admin/Funcionarias'
import Relatorios from './pages/admin/Relatorios'
import LoginFuncionaria from './pages/funcionario/Login'
import LancarProducao from './pages/funcionario/LancarProducao'

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/cortes/novo" element={<NovoCorte />} />
        <Route path="/admin/funcionarias" element={<Funcionarias />} />
        <Route path="/admin/relatorios" element={<Relatorios />} />
        <Route path="/funcionario/login" element={<LoginFuncionaria />} />
        <Route path="/funcionario/lancar" element={<LancarProducao />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App