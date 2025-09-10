"use client"
import { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      // Mostrar el botón cuando el usuario haya scrolleado más de 300px
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
        setShowTooltip(false)
      }
    }

    // Mostrar tooltip automáticamente después de 3 segundos de scroll
    const showTooltipTimer = () => {
      if (window.pageYOffset > 800) {
        setTimeout(() => setShowTooltip(true), 2000)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    window.addEventListener('scroll', showTooltipTimer)

    return () => {
      window.removeEventListener('scroll', toggleVisibility)
      window.removeEventListener('scroll', showTooltipTimer)
    }
  }, [])

  const handleWhatsAppClick = () => {
    const message = "Hola, me interesa conocer más sobre sus servicios de desarrollo de software. ¿Podrían brindarme información?"
    const phoneNumber = "51913882945"
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const closeTooltip = () => {
    setShowTooltip(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-16 right-0 mb-2 animate-bounce">
          <div className="relative bg-white text-black px-4 py-2 rounded-lg shadow-lg min-w-[200px]">
            <button 
              onClick={closeTooltip}
              className="absolute -top-2 -right-2 bg-gray-200 hover:bg-gray-300 rounded-full p-1 transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
            <p className="text-sm font-medium">¡Contáctanos!</p>
            <p className="text-xs text-gray-600">¿Necesitas ayuda? Escríbenos</p>
            {/* Arrow pointing down */}
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white"></div>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 animate-pulse"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Ripple effect */}
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
    </div>
  )
}
