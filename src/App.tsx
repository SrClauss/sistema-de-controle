import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import Home from './pages/Home'
import Dashboard from './pages/admin/Dashboard'
import LancarProducao from './pages/funcionario/LancarProducao'

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/funcionario/lancar" element={<LancarProducao />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App