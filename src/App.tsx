import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import Home from './pages/Home'
import Dashboard from './pages/admin/Dashboard'
import NovoCorte from './pages/admin/NovoCorte'
import Funcionarias from './pages/admin/Funcionarias'
import Relatorios from './pages/admin/Relatorios'
import LoginAdmin from './pages/admin/Login'
import LoginFuncionaria from './pages/funcionario/Login'
import LancarProducao from './pages/funcionario/LancarProducao'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/admin/login" element={<LoginAdmin />} />
        <Route path="/admin" element={
          <ProtectedRoute adminOnly>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/cortes/novo" element={
          <ProtectedRoute adminOnly>
            <NovoCorte />
          </ProtectedRoute>
        } />
        <Route path="/admin/funcionarias" element={
          <ProtectedRoute adminOnly>
            <Funcionarias />
          </ProtectedRoute>
        } />
        <Route path="/admin/relatorios" element={
          <ProtectedRoute adminOnly>
            <Relatorios />
          </ProtectedRoute>
        } />

        <Route path="/funcionario/login" element={<LoginFuncionaria />} />
        <Route path="/funcionario/lancar" element={<LancarProducao />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App