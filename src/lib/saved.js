import { useSyncExternalStore } from 'react'
import { getProduct } from '../data/products.js'

// Saved designs live in this browser only. Storage can be blocked, so memory is the source of truth.
const KEY = 'vernoratech:saved'
const listeners = new Set()

export const parseSaved = (raw) => {
  try {
    const list = JSON.parse(raw)
    return Array.isArray(list) ? [...new Set(list)].filter(getProduct) : []
  } catch {
    return []
  }
}

const read = () => {
  try {
    return parseSaved(localStorage.getItem(KEY))
  } catch {
    return []
  }
}

let saved = read()

const subscribe = (listener) => {
  const onStorage = (e) => {
    if (e.key !== KEY) return
    saved = read()
    listener()
  }
  listeners.add(listener)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export const toggleSaved = (slug) => {
  saved = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug]
  try {
    localStorage.setItem(KEY, JSON.stringify(saved))
  } catch {
    // Still works until the page is closed.
  }
  listeners.forEach((listener) => listener())
}

export const useSaved = () => useSyncExternalStore(subscribe, () => saved)
