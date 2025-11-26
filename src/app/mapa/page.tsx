'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { MapPin, Users, MessageCircle, User as UserIcon, Filter, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

// Importação dinâmica do mapa (evita SSR issues)
const MapComponent = dynamic(() => import('@/components/custom/map-component'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-800">
      <div className="text-white text-center">
        <div className="w-16 h-16 border-4 border-[#FFDD33] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="font-bold">Carregando mapa...</p>
      </div>
    </div>
  )
})

type PipeiroAtivo = {
  id: string
  nome: string
  lat: number
  lng: number
  nivel: string
  foto?: string
}

export default function MapaPage() {
  const [empinando, setEmpinando] = useState(false)
  const [pipeirosAtivos, setPipeirosAtivos] = useState<PipeiroAtivo[]>([
    { id: '1', nome: 'João Pipeiro', lat: -23.5505, lng: -46.6333, nivel: 'Mestre do Vento' },
    { id: '2', nome: 'Maria Sky', lat: -23.5515, lng: -46.6343, nivel: 'Pipeiro' },
    { id: '3', nome: 'Pedro Rabiola', lat: -23.5495, lng: -46.6323, nivel: 'Lenda do Céu' },
    { id: '4', nome: 'Ana Vento', lat: -23.5525, lng: -46.6353, nivel: 'Aprendiz' },
  ])
  const [userLocation, setUserLocation] = useState<[number, number]>([-23.5505, -46.6333])

  useEffect(() => {
    // Simular atualização de localização a cada 10 segundos
    if (empinando) {
      const interval = setInterval(() => {
        // Atualização simulada
        console.log('Atualizando localização...')
      }, 10000)
      return () => clearInterval(interval)
    }
  }, [empinando])

  const toggleEmpinando = () => {
    setEmpinando(!empinando)
    if (!empinando) {
      // Adicionar usuário ao mapa
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude])
        })
      }
    }
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFDD33] to-[#FF6B2C] p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900">PIPA RADAR</h1>
            <p className="text-sm font-bold text-gray-800 flex items-center gap-1">
              <Users className="w-4 h-4" />
              {pipeirosAtivos.length} pipeiros por perto
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-900 hover:bg-white/20"
          >
            <Filter className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative">
        <MapComponent 
          pipeiros={pipeirosAtivos}
          userLocation={userLocation}
          empinando={empinando}
        />

        {/* Floating Button - Estou Empinando */}
        <div className="absolute bottom-24 left-0 right-0 flex justify-center px-4 z-[1000]">
          <Button
            onClick={toggleEmpinando}
            className={`h-16 px-8 text-lg font-black shadow-2xl transition-all duration-300 ${
              empinando
                ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 animate-pulse'
                : 'bg-gradient-to-r from-[#39FF87] to-[#00A8FF] hover:opacity-90'
            }`}
          >
            {empinando ? (
              <>
                <div className="w-3 h-3 bg-white rounded-full mr-3 animate-ping absolute"></div>
                <div className="w-3 h-3 bg-white rounded-full mr-3"></div>
                Empinando Agora
              </>
            ) : (
              <>
                <Plus className="w-6 h-6 mr-2" />
                Estou Empinando
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-gray-800 border-t border-gray-700 px-2 py-3 flex justify-around items-center">
        <Link href="/mapa" className="flex flex-col items-center gap-1 text-[#FFDD33]">
          <MapPin className="w-6 h-6" strokeWidth={2.5} />
          <span className="text-xs font-bold">Mapa</span>
        </Link>
        <Link href="/feed" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
          <MessageCircle className="w-6 h-6" />
          <span className="text-xs font-bold">Feed</span>
        </Link>
        <Link href="/perfil" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
          <UserIcon className="w-6 h-6" />
          <span className="text-xs font-bold">Perfil</span>
        </Link>
      </nav>
    </div>
  )
}
