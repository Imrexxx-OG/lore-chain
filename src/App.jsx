import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/authStore'
import Login from './components/Login'
import StoryBuilder from './components/StoryBuilder'
import Preview from './components/Preview'
import Feed from './components/Feed'
import { useEffect } from 'react'

function App() {
  const { initAuth, loading } = useAuthStore()

  useEffect(() => {
    initAuth()
  }, [])

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>Loading...</div>

  return (
    <div style={{ minHeight: '100vh', background: 'var(--gradient-bg)' }}>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/builder" element={<StoryBuilder />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
    </div>
  )
}

export default App