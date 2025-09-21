// Add route in App.jsx: <Route path="/feed" element={<Feed />} />

import { useState, useEffect } from 'react'
import { useStoryStore } from '../stores/storyStore' // Reuse for mock data

const Feed = () => {
  const { panels } = useStoryStore() // Mock: Load from backend later
  const [stories, setStories] = useState([])

  useEffect(() => {
    // Mock fetch
    setStories([{ id: 1, panels, owner: 'User1', minted: true }])
    // Later: fetch('/api/stories')
  }, [])

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: 'white', marginBottom: '1.5rem' }}>Community Feed</h1>
      {stories.map(story => (
        <div key={story.id} className="bg-white" style={{ marginBottom: '1rem' }}>
          <p>By {story.owner}</p>
          <p>Minted NFT: {story.minted ? 'Yes' : 'No'}</p>
          <button onClick={() => {/* Navigate to preview with story ID */}} className="btn-primary" style={{ marginRight: '0.5rem' }}>View Story</button>
          <a href={`https://testnets.opensea.io/assets/mumbai/${story.id}`} style={{ color: 'var(--anime-purple)', textDecoration: 'underline' }}>View on OpenSea Testnet</a>
        </div>
      ))}
    </div>
  )
}

export default Feed