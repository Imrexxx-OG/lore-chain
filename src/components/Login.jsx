import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react' // Assuming lucide-react is installed for icons

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isRegister, setIsRegister] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { login, register, user } = useAuthStore()

  if (user) navigate('/builder')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      if (isRegister) {
        await register(email, password)
      } else {
        await login(email, password)
      }
      navigate('/builder')
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.')
    }
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'var(--gradient-bg)',
      padding: '1rem'
    }}>
      <form onSubmit={handleSubmit} style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
        width: '100%',
        maxWidth: '28rem',
        position: 'relative',
        overflow: 'hidden'
      }} aria-label={isRegister ? 'Registration Form' : 'Login Form'}>
        {/* Subtle anime-inspired gradient overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(168,85,247,0.1) 100%)',
          pointerEvents: 'none'
        }} />

        <h1 style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: 'var(--anime-purple)',
          marginBottom: '1.5rem',
          textAlign: 'center',
          letterSpacing: '-0.025em'
        }}>{isRegister ? 'Create Account' : 'Welcome Back'}</h1>

        {error && (
          <div style={{
            backgroundColor: '#FEE2E2',
            color: '#B91C1C',
            padding: '0.75rem',
            borderRadius: '0.5rem',
            marginBottom: '1rem',
            textAlign: 'center',
            fontSize: '0.875rem'
          }}>
            {error}
          </div>
        )}

        <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
          <Mail style={{
            position: 'absolute',
            left: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#9CA3AF',
            width: '1.25rem',
            height: '1.25rem'
          }} />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={{
              width: '100%',
              padding: '0.75rem 1rem 0.75rem 3rem',
              border: '1px solid #D1D5DB',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--anime-neon)'}
            onBlur={(e) => e.target.style.borderColor = '#D1D5DB'}
            required
            aria-label="Email input"
          />
        </div>

        <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
          <Lock style={{
            position: 'absolute',
            left: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#9CA3AF',
            width: '1.25rem',
            height: '1.25rem'
          }} />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={{
              width: '100%',
              padding: '0.75rem 1rem 0.75rem 3rem',
              border: '1px solid #D1D5DB',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--anime-neon)'}
            onBlur={(e) => e.target.style.borderColor = '#D1D5DB'}
            required
            aria-label="Password input"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#9CA3AF'
            }}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button type="submit" style={{
          width: '100%',
          backgroundColor: 'var(--anime-neon)',
          color: 'white',
          padding: '0.75rem',
          borderRadius: '0.5rem',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background-color 0.2s, transform 0.1s'
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#9F7AEA'}
        onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--anime-neon)'}
        onMouseDown={(e) => e.target.style.transform = 'scale(0.98)'}
        onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
        >
          {isRegister ? 'Register' : 'Login'}
        </button>

        <p style={{
          textAlign: 'center',
          marginTop: '1.25rem',
          fontSize: '0.875rem',
          color: '#6B7280'
        }}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            style={{
              marginLeft: '0.25rem',
              color: 'var(--anime-purple)',
              textDecoration: 'underline',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500'
            }}
            aria-label="Toggle between login and register"
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </form>
    </div>
  )
}

export default Login