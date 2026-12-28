import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import DesignsPage from './pages/DesignsPage.jsx'

const loadDesignPage = () => import('./pages/DesignPage.jsx')
const loadContactPage = () => import('./pages/ContactPage.jsx')
const DesignPage = lazy(loadDesignPage)
const ContactPage = lazy(loadContactPage)

export default function App() {
  const { pathname, hash, key } = useLocation()
  const navigation = useNavigationType()

  // Fetch the other pages early so they open without a wait.
  useEffect(() => {
    const timer = setTimeout(() => {
      loadDesignPage()
      loadContactPage()
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // `key` changes on every click, so tapping the same section link again still scrolls to it.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [pathname, hash, key])

  // On Back, the browser returns visitors to where they were.
  useEffect(() => {
    if (!hash && navigation !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, navigation])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="content" tabIndex={-1} className="flex-1">
        <Suspense
          fallback={
            <p className="wrap py-16" role="status">
              Loading…
            </p>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/designs" element={<DesignsPage />} />
            <Route path="/designs/:slug" element={<DesignPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/designs" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
