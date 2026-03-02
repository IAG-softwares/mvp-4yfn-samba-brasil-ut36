import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import LessonsPage from './pages/LessonsPage'
import RecipesPage from './pages/RecipesPage'
import CulturePage from './pages/CulturePage'

function App() {
  return (
    <Layout>
      <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/lessons" element={<LessonsPage />} />
          <Route path="/recipes" element={<RecipesPage />} />
          <Route path="/culture" element={<CulturePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default App
