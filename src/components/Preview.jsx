import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useStoryStore } from '../stores/storyStore'
import { useAuthStore } from '../stores/authStore'
import { ArrowLeft } from 'lucide-react'

const Preview = () => {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { panels } = useStoryStore()
  const [currentPanel, setCurrentPanel] = useState(1)
  const [storyEnded, setStoryEnded] = useState(false)

  if (!user) return <Navigate to="/login" />

  useEffect(() => {
    if (currentPanel > panels.length) setStoryEnded(true)
  }, [currentPanel, panels.length])

  const handleChoice = (nextId) => {
    if (nextId) {
      setCurrentPanel(nextId)
    } else {
      setStoryEnded(true)
    }
  }

  if (storyEnded) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', color: 'white' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Story End! Mint your NFT now.</h2>
        <button
          onClick={() => {/* Later: Trigger ethers.js mint on Polygon testnet */}}
          className="btn-primary"
          style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem' }}
        >
          Mint on Polygon Testnet
        </button>
        <button onClick={() => navigate('/builder')} style={{ marginTop: '1rem', color: 'white', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}>Edit Story</button>
      </div>
    )
  }

  const panel = panels.find(p => p.id === currentPanel)

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'black', color: 'white', position: 'relative', overflow: 'hidden' }}>
      {/* Back button */}
      <button
        onClick={() => navigate('/builder')}
        style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 10, backgroundColor: '#1F2937', padding: '0.5rem', borderRadius: '0.25rem' }}
        aria-label="Back to builder"
      >
        <ArrowLeft size={20} />
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPanel}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '1rem' }}
        >
          {panel.image && (
            <motion.img
              src={panel.image}
              alt={`Panel ${currentPanel}`}
              style={{ width: '100%', maxWidth: '32rem', height: '16rem', objectFit: 'cover', borderRadius: '0.25rem', marginBottom: '1rem' }}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            />
          )}
          <motion.h2
            style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center' }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Panel {currentPanel}
          </motion.h2>
          <motion.p
            style={{ fontSize: '1.125rem', marginBottom: '1.5rem', textAlign: 'center', maxWidth: '48rem' }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {panel.text}
          </motion.p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {panel.choices.map((choice, index) => (
              <motion.button
                key={index}
                onClick={() => handleChoice(choice.next)}
                style={{ backgroundColor: 'var(--anime-purple)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                {choice.text || `Choice ${index + 1}`}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default Preview