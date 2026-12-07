import { useEffect, useState } from 'react'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

/** useState, který si hodnotu pamatuje v localStorage. Klíč se během života komponenty nemění. */
export function useLocalStorage<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // soukromé okno / plné úložiště – nastavení se jen nezapamatuje
    }
  }, [key, value])

  return [value, setValue] as const
}
