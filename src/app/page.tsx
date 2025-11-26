'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin, Users, MessageCircle, Trophy, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [onboardingStep, setOnboardingStep] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  const onboardingScreens = [
    {
      icon: MapPin,
      title: 'Encontre Pipeiros',
      description: 'Veja em tempo real quem está empinando pipa perto de você',
      color: 'from-[#FFDD33] to-[#FF6B2C]'
    },
    {
      icon: Users,
      title: 'Comunidade Ativa',
      description: 'Conecte-se com outros pipeiros, compartilhe fotos e participe de eventos',
      color: 'from-[#00A8FF] to-[#39FF87]'
    },
    {
      icon: Trophy,
      title: 'Suba de Nível',
      description: 'Ganhe pontos, conquiste badges e torne-se uma Lenda do Céu',
      color: 'from-[#FF6B2C] to-[#FFDD33]'
    }
  ]

  if (showSplash) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#00A8FF] via-[#FFDD33] to-[#FF6B2C] flex items-center justify-center overflow-hidden">
        <div className="text-center animate-in fade-in zoom-in duration-700">
          <div className="relative">
            {/* Pipa animada */}
            <div className="w-32 h-32 mx-auto mb-6 animate-bounce">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
                <polygon points="50,10 90,50 50,90 10,50" fill="#FFDD33" stroke="#FF6B2C" strokeWidth="3"/>
                <line x1="50" y1="90" x2="50" y2="120" stroke="#39FF87" strokeWidth="2"/>
                <circle cx="50" cy="50" r="8" fill="#FF6B2C"/>
              </svg>
            </div>
            
            <h1 className="text-6xl font-black text-white mb-2 tracking-tight drop-shadow-lg">
              PIPA RADAR
            </h1>
            <p className="text-xl font-bold text-white/90">
              Conectando pipeiros em tempo real
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (onboardingStep < onboardingScreens.length) {
    const screen = onboardingScreens[onboardingStep]
    const Icon = screen.icon

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 pt-8">
          {onboardingScreens.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === onboardingStep 
                  ? 'w-8 bg-[#FFDD33]' 
                  : 'w-2 bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
          <div className={`w-40 h-40 rounded-full bg-gradient-to-br ${screen.color} flex items-center justify-center mb-8 animate-in zoom-in duration-500 shadow-2xl`}>
            <Icon className="w-20 h-20 text-white" strokeWidth={2.5} />
          </div>

          <h2 className="text-4xl font-black text-white mb-4 text-center">
            {screen.title}
          </h2>
          <p className="text-lg text-gray-300 text-center max-w-md leading-relaxed">
            {screen.description}
          </p>
        </div>

        {/* Navigation */}
        <div className="p-6 flex gap-3">
          {onboardingStep > 0 && (
            <Button
              onClick={() => setOnboardingStep(onboardingStep - 1)}
              variant="outline"
              className="flex-1 h-14 text-lg font-bold border-2 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Voltar
            </Button>
          )}
          <Button
            onClick={() => {
              if (onboardingStep === onboardingScreens.length - 1) {
                router.push('/login')
              } else {
                setOnboardingStep(onboardingStep + 1)
              }
            }}
            className={`flex-1 h-14 text-lg font-black bg-gradient-to-r ${screen.color} hover:opacity-90 transition-opacity shadow-lg`}
          >
            {onboardingStep === onboardingScreens.length - 1 ? 'Começar' : 'Próximo'}
            <ChevronRight className="ml-2 w-6 h-6" />
          </Button>
        </div>
      </div>
    )
  }

  return null
}
