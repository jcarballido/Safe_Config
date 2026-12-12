import { create } from 'zustand'
import { DEMO_MODE } from '../config/demo'

const STORAGE_KEY = 'sa_config_demo'

const hasStoredDemo = () => {
  if (typeof window === 'undefined') return false
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

type DemoState = {
  demoActive: boolean
  enableDemo: () => void
  disableDemo: () => void
}

export const useDemoStore = create<DemoState>((set) => ({
  // Build-time demo mode is always active. Otherwise the demo can be entered
  // from the login screen and is remembered for the current browser session.
  demoActive: DEMO_MODE || hasStoredDemo(),
  enableDemo: () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      // Storage can be unavailable in private contexts; demo still works.
    }
    set({ demoActive: true })
  },
  disableDemo: () => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage failures and reload into the normal app.
    }
    window.location.reload()
  },
}))

export const isDemoActive = () => useDemoStore.getState().demoActive
