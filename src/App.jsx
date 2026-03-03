import { useState } from 'react'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Portal from './pages/Portal'
import Accounts from './pages/Accounts'
import Admission from './pages/Admission'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home setPage={setCurrentPage} />
      case 'portal': return <Portal />
      case 'accounts': return <Accounts />
      case 'admission': return <Admission />
      default: return <Home setPage={setCurrentPage} />
    }
  }

  return (
    <div className="app-wrapper">
      <NavBar currentPage={currentPage} setPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App
