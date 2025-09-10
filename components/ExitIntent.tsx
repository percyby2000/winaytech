"use client"
import { useEffect } from 'react'

export default function ExitIntent() {
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        document.title = '¡Te extrañamos! 😢 - Wiñaytech'
      } else {
        document.title = 'Wiñaytech - Desarrollo de Software Empresarial'
      }
    }

    // Solo agregar el event listener para el cambio de visibilidad
    document.addEventListener('visibilitychange', handleVisibilityChange)

    // Cleanup
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return null
}
