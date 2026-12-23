import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import DesignsPage from './pages/DesignsPage.jsx'
import DesignPage from './pages/DesignPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

export default function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/designs" element={<DesignsPage />} />
          <Route path="/designs/:slug" element={<DesignPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/designs" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
