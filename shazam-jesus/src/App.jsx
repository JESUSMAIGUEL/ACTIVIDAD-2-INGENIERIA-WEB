import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Simulator from './pages/Simulator'
import CreditForm from './pages/CreditForm'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'simulator':
        return <Simulator />
      case 'form':
        return <CreditForm />
      default:
        return <Home />
    }
  }

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <footer className="app-footer">
        <p>&copy; 2025 CreditSmart. Todos los derechos reservados.</p>
      </footer>
    </div>
    
  )
}

export default App
