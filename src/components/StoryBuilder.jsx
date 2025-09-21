import { useState } from 'react'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useNavigate } from 'react-router-dom'
import { useStoryStore } from '../stores/storyStore'
import { useAuthStore } from '../stores/authStore'
import { Plus, Trash2, GripVertical, Image as ImageIcon, Edit2, Save } from 'lucide-react'

function SortablePanel({ panel, index, updatePanel, removePanel }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition
  } = useSortable({ id: panel.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  }

  return (
    <div ref={setNodeRef} style={{
      ...style,
      backgroundColor: 'white',
      padding: '1.25rem',
      borderRadius: '0.75rem',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      marginBottom: '1.5rem',
      position: 'relative',
      overflow: 'hidden',
      transition: 'box-shadow 0.2s'
    }}
    onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 6px 16px rgba(168,85,247,0.2)'}
    onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
    >
      {/* Subtle neon glow overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, rgba(139,92,246,0.05) 0%, rgba(168,85,247,0.05) 100%)',
        pointerEvents: 'none'
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <GripVertical {...attributes} {...listeners} style={{ cursor: 'grab', color: '#9CA3AF' }} size={20} aria-label="Drag to reorder" />
          <span style={{ fontSize: '1rem', fontWeight: '600', color: '#4B5563' }}>Panel {index + 1}</span>
        </div>
        <Trash2 onClick={() => removePanel(panel.id)} style={{ color: '#EF4444', cursor: 'pointer', transition: 'color 0.2s' }} size={20} aria-label="Delete panel"
          onMouseEnter={(e) => e.currentTarget.style.color = '#DC2626'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#EF4444'}
        />
      </div>

      <div style={{ position: 'relative', marginBottom: '1rem' }}>
        <Edit2 style={{
          position: 'absolute',
          left: '1rem',
          top: '1rem',
          color: '#9CA3AF',
          width: '1rem',
          height: '1rem'
        }} />
        <textarea
          value={panel.text}
          onChange={(e) => updatePanel(panel.id, { text: e.target.value })}
          placeholder="Describe this panel's scene (e.g., 'A mysterious figure appears in the neon-lit alley...')"
          style={{
            width: '100%',
            padding: '1rem 1rem 1rem 3rem',
            border: '1px solid #D1D5DB',
            borderRadius: '0.5rem',
            minHeight: '6rem',
            fontSize: '1rem',
            resize: 'vertical',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--anime-neon)'}
          onBlur={(e) => e.target.style.borderColor = '#D1D5DB'}
          aria-label={`Text for panel ${index + 1}`}
          rows={3}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor={`image-upload-${panel.id}`} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#6B7280',
          fontSize: '0.875rem',
          cursor: 'pointer',
          transition: 'color 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--anime-purple)'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#6B7280'}
        >
          <ImageIcon size={18} />
          Upload Image (optional)
        </label>
        <input
          id={`image-upload-${panel.id}`}
          type="file"
          onChange={(e) => {
            const file = e.target.files[0]
            if (file) updatePanel(panel.id, { image: URL.createObjectURL(file) })
          }}
          style={{ display: 'none' }}
          accept="image/*"
          aria-label="Upload image for panel"
        />
        {panel.image && (
          <img src={panel.image} alt={`Panel ${index + 1} preview`} style={{
            width: '100%',
            height: '12rem',
            objectFit: 'cover',
            borderRadius: '0.5rem',
            marginTop: '0.75rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }} />
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {panel.choices.map((choice, cIndex) => (
          <div key={cIndex} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <input
              type="text"
              value={choice.text}
              onChange={(e) => {
                const newChoices = [...panel.choices]
                newChoices[cIndex].text = e.target.value
                updatePanel(panel.id, { choices: newChoices })
              }}
              placeholder={`Choice ${cIndex + 1} (e.g., 'Fight the shadow')`}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #D1D5DB',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--anime-neon)'}
              onBlur={(e) => e.target.style.borderColor = '#D1D5DB'}
              aria-label={`Choice ${cIndex + 1} text`}
            />
            <input
              type="number"
              value={choice.next || ''}
              onChange={(e) => {
                const newChoices = [...panel.choices]
                newChoices[cIndex].next = e.target.value ? parseInt(e.target.value) : null
                updatePanel(panel.id, { choices: newChoices })
              }}
              placeholder="Next panel ID (leave blank for story end)"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #D1D5DB',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--anime-neon)'}
              onBlur={(e) => e.target.style.borderColor = '#D1D5DB'}
              aria-label={`Next panel for choice ${cIndex + 1}`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

const StoryBuilder = () => {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { panels, addPanel, removePanel, updatePanel, saveStory } = useStoryStore()
  const [activeId, setActiveId] = useState(null)
  const [saveError, setSaveError] = useState(null)

  if (!user) return <Navigate to="/login" />

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (active.id !== over.id) {
      const oldIndex = panels.findIndex(p => p.id === active.id)
      const newIndex = panels.findIndex(p => p.id === over.id)
      const newPanels = arrayMove(panels, oldIndex, newIndex)
      newPanels.forEach((p, i) => updatePanel(p.id, { id: i + 1 }))
    }
  }

  const handleSave = async () => {
    setSaveError(null)
    const result = await saveStory()
    if (result.success) {
      const metadata = { name: 'Anime Story NFT', description: 'Interactive lore', panels }
      console.log('Mock metadata for IPFS:', metadata)
      navigate('/preview')
    } else {
      setSaveError('Failed to save story. Please try again.')
    }
  }

  return (
    <div className="container" style={{
      maxWidth: '64rem',
      padding: '2rem 1rem'
    }}>
      <h1 style={{
        fontSize: '2.25rem',
        fontWeight: 'bold',
        color: 'white',
        marginBottom: '1rem',
        textAlign: 'center',
        letterSpacing: '-0.025em'
      }}>LoreChain Story Builder</h1>
      <p style={{
        color: 'white',
        marginBottom: '2rem',
        textAlign: 'center',
        fontSize: '1.125rem',
        opacity: 0.9
      }}>Craft your anime-inspired adventure: Drag to reorder, add panels (up to 5), and mint as NFT!</p>

      {saveError && (
        <div style={{
          backgroundColor: '#FEE2E2',
          color: '#B91C1C',
          padding: '1rem',
          borderRadius: '0.5rem',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          {saveError}
        </div>
      )}

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd} onDragStart={({ active }) => setActiveId(active.id)}>
        <SortableContext items={panels.map(p => p.id)} strategy={verticalListSortingStrategy}>
          {panels.map((panel, index) => (
            <SortablePanel
              key={panel.id}
              panel={panel}
              index={index}
              updatePanel={updatePanel}
              removePanel={removePanel}
            />
          ))}
        </SortableContext>
      </DndContext>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
        <button
          onClick={addPanel}
          disabled={panels.length >= 5}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: '#10B981',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s, transform 0.1s, opacity 0.2s',
            opacity: panels.length >= 5 ? 0.5 : 1
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#059669'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#10B981'}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          aria-label="Add new panel"
        >
          <Plus size={20} /> Add Panel
        </button>

        <button
          onClick={handleSave}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: 'var(--anime-neon)',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s, transform 0.1s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#9F7AEA'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--anime-neon)'}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Save size={20} /> Save & Preview
        </button>

        <button style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          backgroundColor: '#7C3AED',
          color: 'white',
          padding: '0.75rem 1.5rem',
          borderRadius: '0.5rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background-color 0.2s, transform 0.1s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#6D28D9'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#7C3AED'}
        onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
        onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          Mint as NFT
        </button>
      </div>
    </div>
  )
}

export default StoryBuilder