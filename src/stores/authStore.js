import { create } from 'zustand'
import { auth } from '../firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  register: async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      set({ user: userCredential.user })
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  },
  login: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      set({ user: userCredential.user })
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },
  logout: async () => {
    await signOut(auth)
    set({ user: null })
  },
  initAuth: () => {
    onAuthStateChanged(auth, (user) => {
      set({ user, loading: false })
    })
  }
}))